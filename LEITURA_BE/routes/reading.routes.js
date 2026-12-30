import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/reading.controller.js';

// montado em /api/readers/:readerId/library/:publicationId/pages (mergeParams para ter acesso aos ids)
const router = Router({ mergeParams: true });

const pageParams = {
  readerId: Joi.string().hex().length(24).required()
    .messages({ '*': 'O readerId tem de ser um id com 24 caracteres hexadecimais.' }),
  publicationId: Joi.number().integer().min(1).required()
    .messages({ '*': 'O publicationId tem de ser um número inteiro positivo.' })
};

// US027 - ler a página seguinte (POST porque altera o progresso de leitura)
router.post('/next',
  celebrate({ params: pageParams }),
  controller.readNextPage);

// US027 - ler a página anterior
router.post('/previous',
  celebrate({ params: pageParams }),
  controller.readPreviousPage);

// US046 (DOGEAR_FE) - consultar a página atual sem alterar o progresso
router.get('/current',
  celebrate({ params: pageParams }),
  controller.readCurrentPage);

// US047 (DOGEAR_FE) - ir para uma posição (marcador, destaque ou nota)
// tem de ficar depois de /next e /previous, senão o Express tratava "next" como uma posição
router.post('/:position',
  celebrate({
    params: {
      ...pageParams,
      position: Joi.number().integer().min(1).required()
        .messages({ '*': 'A posição tem de ser um número inteiro maior ou igual a 1.' })
    }
  }),
  controller.readPageAt);

export default router;