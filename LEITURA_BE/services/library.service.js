import * as repo from '../repositories/libraryItem.repository.js';
import * as readerRepo from '../repositories/reader.repository.js';
import * as subscriptionRepo from '../repositories/subscription.repository.js';
import * as shelfRepo from '../repositories/shelf.repository.js';
import * as bookmarkRepo from '../repositories/bookmark.repository.js';
import * as highlightRepo from '../repositories/highlight.repository.js';
import * as noteRepo from '../repositories/note.repository.js';
import * as catalogo from './clients/catalogo.WebService.js';
import { BadRequestException, ConflictException, ForbiddenException, NotFoundException } from '../utils/exceptions.js';
import { toLibraryItem } from '../models/DTO/libraryItem.dto.js';

const PUBLISHED = 'Published';      // PublicationStatus.Published do CATALOGO_BE (PUBLICADA)

async function ensureReaderExists(readerId) {
  if (!(await readerRepo.findById(readerId))) {
    throw new NotFoundException(`O leitor com id=${readerId} não existe.`);
  }
}

// US024 - listar a biblioteca pessoal, filtrando opcionalmente por estado de leitura e/ou por estante
export async function getLibrary(readerId, { readingStatus, shelfId } = {}) {
  await ensureReaderExists(readerId);
  const filter = {};
  if (readingStatus) {
    filter.readingStatus = readingStatus;
  }
  if (shelfId) {
    const shelf = await shelfRepo.findByIdAndReader(shelfId, readerId);
    if (!shelf) {
      throw new NotFoundException(`A estante com id=${shelfId} não existe para o leitor com id=${readerId}.`);
    }
    filter.publicationId = { $in: shelf.publicationIds };
  }
  return (await repo.findByReader(readerId, filter)).map(toLibraryItem);
}

// US023 - adicionar uma publicação à biblioteca pessoal
export async function addPublication(readerId, publicationId) {
  await ensureReaderExists(readerId);

  const subscription = await subscriptionRepo.findCurrentActive(readerId);
  if (!subscription) {
    throw new ForbiddenException('O leitor não tem uma subscrição ativa.');
  }

  if (await repo.findByReaderAndPublication(readerId, publicationId)) {
    throw new ConflictException(`A publicação com id=${publicationId} já está na biblioteca do leitor.`);
  }

  const publication = await catalogo.getPublication(publicationId);
  if (publication.status !== PUBLISHED) {
    throw new ConflictException(`A publicação com id=${publicationId} não está no estado PUBLICADA.`);
  }

  const plan = await catalogo.getSubscriptionPlan(subscription.planId);
  const includedTypes = plan.publicationTypes.map(t => t.designation.toLowerCase());
  if (!includedTypes.includes(publication.publicationType.toLowerCase())) {
    throw new ForbiddenException(`O tipo "${publication.publicationType}" não está incluído no plano "${plan.designation}".`);
  }

  // maxPublications = null -> plano ilimitado
  if (plan.maxPublications != null && await repo.countByReader(readerId) >= plan.maxPublications) {
    throw new ConflictException(`O limite de ${plan.maxPublications} publicações do plano "${plan.designation}" já foi atingido.`);
  }

  try {
    return toLibraryItem(await repo.create({
      reader: readerId,
      publicationId: publication.publicationId,
      title: publication.title,
      cover: publication.cover,
      publicationType: publication.publicationType,
      extension: publication.extension
    }));
  } catch (e) {
    if (e.name === 'ValidationError') throw new BadRequestException(e.message);
    if (e.code === 11000) throw new ConflictException(`A publicação com id=${publicationId} já está na biblioteca do leitor.`);
    throw e;
  }
}

// US025 - remover uma publicação da biblioteca pessoal
// elimina os marcadores, destaques e notas da publicação e retira-a de todas as estantes do leitor
export async function removePublication(readerId, publicationId) {
  await ensureReaderExists(readerId);
  if (!(await repo.findByReaderAndPublication(readerId, publicationId))) {
    throw new NotFoundException(`A publicação com id=${publicationId} não está na biblioteca do leitor.`);
  }
  await bookmarkRepo.deleteByReaderAndPublication(readerId, publicationId);
  await noteRepo.deleteByReaderAndPublication(readerId, publicationId);
  await highlightRepo.deleteByReaderAndPublication(readerId, publicationId);
  await shelfRepo.removePublicationFromAll(readerId, publicationId);
  await repo.deleteByReaderAndPublication(readerId, publicationId);     // por último: se algo falhar antes, pode repetir-se o pedido
}

// US036 - nº de leitores com a publicação na biblioteca (o CATALOGO_BE só a deixa retirar se for 0)
export async function getPublicationReaders(publicationId) {
  return { publicationId: Number(publicationId), readers: await repo.countByPublication(publicationId) };
}
