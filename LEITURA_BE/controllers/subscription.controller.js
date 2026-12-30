import * as service from '../services/subscription.service.js';

// US020 - pedir a subscrição de um plano
export async function requestSubscription(req, res) {
  const created = await service.requestSubscription(req.params.readerId, req.body.planId);
  res.status(201)
     .location(`/api/readers/${created.readerId}/subscriptions/${created.id}`)
     .json(created);
}

export async function getReaderSubscriptions(req, res) {
  res.json(await service.getReaderSubscriptions(req.params.readerId));
}

// US021 - ativar uma subscrição pendente
export async function activateSubscription(req, res) {
  res.json(await service.activateSubscription(req.params.readerId, req.params.id));
}

export async function cancelSubscription(req, res) {
  res.json(await service.cancelSubscription(req.params.readerId, req.params.id));
}

// US037 - subscrição ativa do leitor (204 se não tiver nenhuma)
export async function getActiveSubscription(req, res) {
  const active = await service.getActiveSubscription(req.params.readerId);
  if (!active) return res.status(204).end();
  res.json(active);
}

// US055 - pedidos de subscrição pendentes (mais antigos primeiro)
export async function getPendingSubscriptions(req, res) {
  res.json(await service.getPendingSubscriptions());
}
