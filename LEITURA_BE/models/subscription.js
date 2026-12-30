import { Schema, model } from 'mongoose';

// estados guardados na BD; EXPIRADA não é guardado, é calculado (ATIVA com endDate já passada)
export const SubscriptionStatus = Object.freeze({
  PENDING: 'PENDENTE',
  ACTIVE: 'ATIVA',
  CANCELLED: 'CANCELADA',
  EXPIRED: 'EXPIRADA'
});

const subscriptionSchema = new Schema({
  reader: { type: Schema.Types.ObjectId, ref: 'Reader', required: true },
  planId: { type: Number, required: true },               // SubscriptionPlanId do CATALOGO_BE
  planDesignation: { type: String, trim: true },          // designação do plano no momento do pedido
  status: {
    type: String,
    enum: [SubscriptionStatus.PENDING, SubscriptionStatus.ACTIVE, SubscriptionStatus.CANCELLED],
    default: SubscriptionStatus.PENDING
  },
  requestDate: { type: Date, default: Date.now },
  startDate: { type: Date, default: null },               // definida no pedido (US020) e recalculada na ativação (US021)
  endDate: { type: Date, default: null },                 // calculada na ativação (US021)
  activationDate: { type: Date, default: null },          // quando o administrador ativou (US021)
  cancellationDate: { type: Date, default: null }
});

// US020 - o leitor não pode ter mais do que um pedido pendente (também protege contra pedidos simultâneos)
subscriptionSchema.index(
  { reader: 1 },
  { unique: true, partialFilterExpression: { status: SubscriptionStatus.PENDING } }
);

// estado efetivo: uma subscrição ativa cuja data de fim já passou é considerada EXPIRADA
subscriptionSchema.statics.effectiveStatus = function (s, now = new Date()) {
  if (s.status === SubscriptionStatus.ACTIVE && s.endDate && s.endDate < now) {
    return SubscriptionStatus.EXPIRED;
  }
  return s.status;
};

export const Subscription = model('Subscription', subscriptionSchema);
