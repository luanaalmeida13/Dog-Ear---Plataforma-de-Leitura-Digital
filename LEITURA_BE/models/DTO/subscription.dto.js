import { Subscription } from '../subscription.js';

export const toSubscription = (s) => ({
  id: String(s._id),
  readerId: String(s.reader),
  planId: s.planId,
  planDesignation: s.planDesignation ?? null,
  status: Subscription.effectiveStatus(s),
  requestDate: s.requestDate,
  startDate: s.startDate,
  endDate: s.endDate,
  activationDate: s.activationDate ?? null,
  cancellationDate: s.cancellationDate
});

// US055 - pedido pendente com os dados do leitor (o campo reader vem preenchido com populate)
export const toPendingSubscription = (s) => ({
  id: String(s._id),
  readerId: String(s.reader?._id ?? s.reader),
  readerName: s.reader?.name ?? null,
  readerEmail: s.reader?.email ?? null,
  planId: s.planId,
  planDesignation: s.planDesignation ?? null,
  status: s.status,
  requestDate: s.requestDate,
  startDate: s.startDate
});
