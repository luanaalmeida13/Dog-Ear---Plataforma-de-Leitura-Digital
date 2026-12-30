import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/statistics.controller.js';

// montado em /api/publishers/:publisherId/statistics (mergeParams para ter acesso ao publisherId)
const router = Router({ mergeParams: true });

// US035 - estatísticas de leitura das publicações da editora (nº de leitores, percentagem média lida e taxa de conclusão)
router.get('/',
  celebrate({
    params: {
      publisherId: Joi.number().integer().positive().required()
        .messages({ '*': 'O publisherId tem de ser um número inteiro positivo.' })
    }
  }),
  controller.getPublisherStatistics);

export default router;
