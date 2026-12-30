import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/library.controller.js';
import { ReadingStatus } from '../models/libraryItem.js';

// montado em /api/readers/:readerId/library (mergeParams para ter acesso ao readerId)
const router = Router({ mergeParams: true });

// US024 - listar a biblioteca pessoal (?readingStatus=POR LER|EM LEITURA|CONCLUÍDA e/ou ?shelfId=...)
router.get('/',
  celebrate({
    params: { readerId: Joi.string().hex().length(24).required() },
    query: Joi.object({
      readingStatus: Joi.string().valid(...Object.values(ReadingStatus)),
      shelfId: Joi.string().hex().length(24)
    })
  }),
  controller.getLibrary);

// US023 - adicionar publicação à biblioteca pessoal
router.post('/',
  celebrate({
    params: { readerId: Joi.string().hex().length(24).required() },
    body: Joi.object({
      publicationId: Joi.number().integer().positive().required()
    })
  }),
  controller.addPublication);

// US025 - remover publicação da biblioteca pessoal
router.delete('/:publicationId',
  celebrate({
    params: {
      readerId: Joi.string().hex().length(24).required(),
      publicationId: Joi.number().integer().positive().required()
    }
  }),
  controller.removePublication);

export default router;

// US036 - nº de leitores que têm a publicação na biblioteca, montado em /api/publications/:publicationId/readers
// (pedido pelo CATALOGO_BE: uma publicação só pode ser retirada se não estiver na biblioteca de nenhum leitor)
export const publicationReadersRouter = Router({ mergeParams: true });

publicationReadersRouter.get('/',
  celebrate({
    params: {
      publicationId: Joi.number().integer().positive().required()
        .messages({ '*': 'O publicationId tem de ser um número inteiro positivo.' })
    }
  }),
  controller.getPublicationReaders);
