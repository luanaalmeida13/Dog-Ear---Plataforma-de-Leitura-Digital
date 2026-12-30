import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/highlight.controller.js';
import { HighlightColor, HEX_COLOR_PATTERN } from '../models/highlight.js';

// montado em /api/readers/:readerId/publications/:publicationId/highlights (mergeParams para ter acesso aos ids)
const router = Router({ mergeParams: true });

const publicationParams = {
  readerId: Joi.string().hex().length(24).required()
    .messages({ '*': 'O readerId tem de ser um id com 24 caracteres hexadecimais.' }),
  publicationId: Joi.number().integer().min(1).required()
    .messages({ '*': 'O publicationId tem de ser um número inteiro positivo.' })
};

const highlightParams = {
  ...publicationParams,
  id: Joi.string().hex().length(24).required()
    .messages({ '*': 'O id do destaque tem de ter 24 caracteres hexadecimais.' })
};

// US029 - criar destaque
router.post('/',
  celebrate({
    params: publicationParams,
    body: Joi.object({
      position: Joi.number().integer().min(1).required()
        .messages({ '*': 'A posição é obrigatória e tem de ser um número inteiro maior ou igual a 1.' }),
      text: Joi.string().trim().min(1).max(1000).required()
        .messages({ '*': 'O texto do excerto é obrigatório e tem de ter entre 1 e 1000 caracteres.' }),
      color: Joi.alternatives().try(
        Joi.string().trim().valid(...Object.values(HighlightColor)).insensitive(),
        Joi.string().trim().pattern(HEX_COLOR_PATTERN)
      ).messages({ '*': 'A cor tem de ser AMARELO, VERDE, AZUL, ROSA, LARANJA ou um código no formato #RRGGBB.' })
    }).messages({ 'object.unknown': 'O campo {#label} não é permitido.' })
  }),
  controller.createHighlight);

// US029 - listar destaques (ordenados por posição)
router.get('/',
  celebrate({ params: publicationParams }),
  controller.getHighlights);

// US029 - eliminar destaque
router.delete('/:id',
  celebrate({ params: highlightParams }),
  controller.deleteHighlight);

export default router;