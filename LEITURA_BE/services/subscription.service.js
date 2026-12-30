import * as repo from '../repositories/subscription.repository.js';
import * as readerRepo from '../repositories/reader.repository.js';
import * as libraryItemRepo from '../repositories/libraryItem.repository.js';
import * as catalogo from './clients/catalogo.WebService.js';
import { Subscription, SubscriptionStatus } from '../models/subscription.js';
import { BadRequestException, ConflictException, NotFoundException } from '../utils/exceptions.js';
import { toSubscription, toPendingSubscription } from '../models/DTO/subscription.dto.js';

const DAY_MS = 24 * 60 * 60 * 1000;

// duração dos planos do CATALOGO_BE (PlanDuration), em meses
const PLAN_DURATION_MONTHS = { Monthly: 1, Annual: 12 };

// início (00:00 UTC) do dia de uma data
function startOfDay(date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

// com uma subscrição ativa, a nova começa no dia seguinte ao fim da atual; senão, começa hoje
async function computeStartDate(readerId, now) {
  const active = await repo.findLatestActive(readerId, now);
  return active
    ? startOfDay(new Date(active.endDate.getTime() + DAY_MS))
    : startOfDay(now);
}

// fim da subscrição: último instante antes de passar a duração do plano (ex.: 01/11 mensal -> 30/11 23:59:59.999)
function computeEndDate(startDate, months) {
  const end = new Date(startDate);
  end.setUTCMonth(end.getUTCMonth() + months);
  return new Date(end.getTime() - 1);
}

async function ensureReaderExists(readerId) {
  if (!(await readerRepo.findById(readerId))) {
    throw new NotFoundException(`O leitor com id=${readerId} não existe.`);
  }
}

// US020 - pedir a subscrição de um plano: fica PENDENTE até ser ativada pelo administrador (US021)
export async function requestSubscription(readerId, planId) {
  await ensureReaderExists(readerId);

  if (await repo.findPendingByReader(readerId)) {
    throw new ConflictException('O leitor já tem um pedido de subscrição pendente.');
  }

  const plan = await catalogo.getSubscriptionPlan(planId);
  if (!plan.isActive) {
    throw new ConflictException(`O plano "${plan.designation}" não está ativo e não pode ser subscrito.`);
  }

  const now = new Date();
  const startDate = await computeStartDate(readerId, now);

  try {
    return toSubscription(await repo.create({
      reader: readerId,
      planId: plan.subscriptionPlanId,
      planDesignation: plan.designation,
      status: SubscriptionStatus.PENDING,
      requestDate: now,
      startDate
    }));
  } catch (e) {
    if (e.name === 'ValidationError') throw new BadRequestException(e.message);
    if (e.code === 11000) throw new ConflictException('O leitor já tem um pedido de subscrição pendente.');
    throw e;
  }
}

// US021 - ativar uma subscrição pendente, depois de o administrador confirmar o pagamento
export async function activateSubscription(readerId, id) {
  await ensureReaderExists(readerId);
  const subscription = await repo.findByIdAndReader(id, readerId);
  if (!subscription) {
    throw new NotFoundException(`A subscrição com id=${id} não existe para o leitor com id=${readerId}.`);
  }
  const status = Subscription.effectiveStatus(subscription);
  if (status !== SubscriptionStatus.PENDING) {
    throw new ConflictException(`Só é possível ativar subscrições pendentes (estado atual: ${status}).`);
  }

  const plan = await catalogo.getSubscriptionPlan(subscription.planId);
  const months = PLAN_DURATION_MONTHS[plan.duration];
  if (!months) {
    throw new ConflictException(`A duração "${plan.duration}" do plano "${plan.designation}" não é suportada.`);
  }

  // o limite do plano (null -> ilimitado) não pode ser inferior às publicações que o leitor já tem na biblioteca
  const libraryCount = await libraryItemRepo.countByReader(readerId);
  if (plan.maxPublications != null && plan.maxPublications < libraryCount) {
    throw new ConflictException(`O plano "${plan.designation}" permite ${plan.maxPublications} publicações, mas o leitor tem ${libraryCount} na biblioteca; a ativação foi recusada.`);
  }

  // a data de início é recalculada na ativação (entretanto o pedido pode ter ficado antigo ou a subscrição ativa pode ter mudado)
  const now = new Date();
  const startDate = await computeStartDate(readerId, now);
  const endDate = computeEndDate(startDate, months);

  // só ativa se ainda estiver PENDENTE (evita ativar duas vezes com pedidos simultâneos)
  const activated = await repo.activatePending(id, { startDate, endDate, activationDate: now });
  if (!activated) {
    throw new ConflictException('A subscrição já não está pendente.');
  }
  return toSubscription(activated);
}

// US022 - histórico das subscrições do leitor (mais recentes primeiro)
export async function getReaderSubscriptions(readerId) {
  await ensureReaderExists(readerId);
  return (await repo.findByReader(readerId)).map(toSubscription);
}

// US022 - cancelar um pedido pendente ou a subscrição ativa
export async function cancelSubscription(readerId, id) {
  await ensureReaderExists(readerId);
  const subscription = await repo.findByIdAndReader(id, readerId);
  if (!subscription) {
    throw new NotFoundException(`A subscrição com id=${id} não existe para o leitor com id=${readerId}.`);
  }
  const status = Subscription.effectiveStatus(subscription);
  if (status !== SubscriptionStatus.PENDING && status !== SubscriptionStatus.ACTIVE) {
    throw new ConflictException(`Só é possível cancelar subscrições pendentes ou ativas (estado atual: ${status}).`);
  }
  return toSubscription(await repo.updateById(id, {
    status: SubscriptionStatus.CANCELLED,
    cancellationDate: new Date()
  }));
}

// US037 - subscrição ativa do leitor neste momento (null se não tiver nenhuma)
export async function getActiveSubscription(readerId) {
  await ensureReaderExists(readerId);
  const active = await repo.findCurrentActive(readerId);
  return active ? toSubscription(active) : null;
}

// US055 - pedidos pendentes de todos os leitores, com o nome e o email do leitor para o administrador confirmar o pagamento
export async function getPendingSubscriptions() {
  return (await repo.findAllPending()).map(toPendingSubscription);
}
