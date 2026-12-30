import { Subscription, SubscriptionStatus } from '../models/subscription.js';

export async function findByReader(readerId) {
  return Subscription.find({ reader: readerId }).sort({ requestDate: -1 }).lean();
}

export async function findByIdAndReader(id, readerId) {
  return Subscription.findOne({ _id: id, reader: readerId }).lean();
}

// subscrição ativa em vigor: já começou e ainda não chegou à data de fim
export async function findCurrentActive(readerId, now = new Date()) {
  return Subscription.findOne({
    reader: readerId,
    status: SubscriptionStatus.ACTIVE,
    endDate: { $gte: now },
    $or: [{ startDate: null }, { startDate: { $lte: now } }]
  }).lean();
}

// US055 - todos os pedidos pendentes (os mais antigos primeiro), com o nome e o email do leitor
export async function findAllPending() {
  return Subscription.find({ status: SubscriptionStatus.PENDING })
    .populate('reader', 'name email')
    .sort({ requestDate: 1 })
    .lean();
}

// US020 - pedido pendente do leitor (só pode haver um)
export async function findPendingByReader(readerId) {
  return Subscription.findOne({ reader: readerId, status: SubscriptionStatus.PENDING }).lean();
}

// US020 - subscrição ativa (ainda não expirada) que termina mais tarde, incluindo uma que só comece no futuro
export async function findLatestActive(readerId, now = new Date()) {
  return Subscription.findOne({
    reader: readerId,
    status: SubscriptionStatus.ACTIVE,
    endDate: { $gte: now }
  }).sort({ endDate: -1 }).lean();
}

// US020 - registar o pedido de subscrição
export async function create(data) {
  return await Subscription.create(data);
}

// US021 - passa para ATIVA, mas só se ainda estiver PENDENTE (devolve null se já não estiver)
export async function activatePending(id, { startDate, endDate, activationDate }) {
  return Subscription.findOneAndUpdate(
    { _id: id, status: SubscriptionStatus.PENDING },
    { status: SubscriptionStatus.ACTIVE, startDate, endDate, activationDate },
    { returnDocument: 'after', runValidators: true }
  ).lean();
}

export async function updateById(id, update) {
  return Subscription.findByIdAndUpdate(id, update, {
    returnDocument: 'after',
    runValidators: true
  }).lean();
}
