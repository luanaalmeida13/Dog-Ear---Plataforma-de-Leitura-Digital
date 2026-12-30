import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/bookmark.controller.js';

// montado em /api/readers/:readerId/publications/:publicationId/bookmarks (mergeParams para ter acesso aos ids)
const router = Router({ mergeParams: true });

const publicationParams = {
  readerId: Joi.string().hex().length(24).required()
    .messages({ '*': 'O readerId tem de ser um id com 24 caracteres hexadecimais.' }),
  publicationId: Joi.number().integer().min(1).required()
    .messages({ '*': 'O publicationId tem de ser um número inteiro positivo.' })
};

const bookmarkParams = {
  ...publicationParams,
  id: Joi.string().hex().length(24).required()
    .messages({ '*': 'O id do marcador tem de ter 24 caracteres hexadecimais.' })
};

// US028 - criar marcador (posição obrigatória, etiqueta opcional)
router.post('/',
  celebrate({
    params: publicationParams,
    body: Joi.object({
      position: Joi.number().integer().min(1).required()
        .messages({ '*': 'A posição é obrigatória e tem de ser um número inteiro maior ou igual a 1.' }),
      label: Joi.string().trim().min(1).max(100)
        .messages({ '*': 'A etiqueta, se indicada, tem de ter entre 1 e 100 caracteres.' })
    }).messages({ 'object.unknown': 'O campo {#label} não é permitido.' })
  }),
  controller.createBookmark);

// US028 - listar marcadores (ordenados por posição)
router.get('/',
  celebrate({ params: publicationParams }),
  controller.getBookmarks);

// US028 - eliminar marcador
router.delete('/:id',
  celebrate({ params: bookmarkParams }),
  controller.deleteBookmark);

export default router;