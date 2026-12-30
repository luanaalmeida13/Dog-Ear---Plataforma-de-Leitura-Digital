import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/subscription.controller.js';
import { authenticate, authorize, Roles } from '../middleware.js';

// montado em /api/readers/:readerId/subscriptions (mergeParams para ter acesso ao readerId)
const router = Router({ mergeParams: true });

const readerIdParams = {
  params: { readerId: Joi.string().hex().length(24).required() }
};

const subscriptionIdParams = {
  params: {
    readerId: Joi.string().hex().length(24).required(),
    id: Joi.string().hex().length(24).required()
  }
};

// US020 - pedir a subscrição de um plano (fica PENDENTE)
router.post('/',
  celebrate({
    ...readerIdParams,
    body: Joi.object({
      planId: Joi.number().integer().positive().required()     // SubscriptionPlanId do CATALOGO_BE
    })
  }),
  controller.requestSubscription);

// US022 - histórico das subscrições
router.get('/',
  celebrate(readerIdParams),
  controller.getReaderSubscriptions);

// US037 - subscrição ativa do leitor (usada pelo CATALOGO_BE para saber se uma publicação está incluída no plano)
router.get('/active',
  celebrate(readerIdParams),
  controller.getActiveSubscription);

// US021 - administrador ativa uma subscrição pendente (após confirmar o pagamento)
router.put('/:id/activate',
  celebrate(subscriptionIdParams),
  controller.activateSubscription);

// US022 - cancelar pedido pendente ou subscrição ativa
router.put('/:id/cancel',
  celebrate(subscriptionIdParams),
  controller.cancelSubscription);

export default router;

// US055 - pedidos de subscrição pendentes de todos os leitores (só o administrador), montado em /api/subscriptions
// a ativação usa o endpoint da US021: PUT /api/readers/:readerId/subscriptions/:id/activate
export const pendingSubscriptionsRouter = Router();

pendingSubscriptionsRouter.get('/pending',
  authenticate,
  authorize(Roles.ADMINISTRATOR),
  controller.getPendingSubscriptions);
