import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/note.controller.js';

// montado em /api/readers/:readerId/publications/:publicationId/notes (mergeParams para ter acesso aos ids)
const router = Router({ mergeParams: true });

const publicationParams = {
  readerId: Joi.string().hex().length(24).required()
    .messages({ '*': 'O readerId tem de ser um id com 24 caracteres hexadecimais.' }),
  publicationId: Joi.number().integer().min(1).required()
    .messages({ '*': 'O publicationId tem de ser um número inteiro positivo.' })
};

const noteParams = {
  ...publicationParams,
  id: Joi.string().hex().length(24).required()
    .messages({ '*': 'O id da nota tem de ter 24 caracteres hexadecimais.' })
};

const highlightId = Joi.string().hex().length(24)
  .messages({ '*': 'O highlightId tem de ser um id com 24 caracteres hexadecimais.' });

const text = Joi.string().trim().min(1).max(2000).required()
  .messages({ '*': 'O texto da nota é obrigatório e tem de ter entre 1 e 2000 caracteres.' });

const unknownField = { 'object.unknown': 'O campo {#label} não é permitido.' };

// US030 - criar nota (associada a uma posição OU a um destaque)
router.post('/',
  celebrate({
    params: publicationParams,
    body: Joi.object({
      text,
      position: Joi.number().integer().min(1)
        .messages({ '*': 'A posição tem de ser um número inteiro maior ou igual a 1.' }),
      highlightId
    }).xor('position', 'highlightId')
      .messages({
        ...unknownField,
        'object.missing': 'A nota tem de estar associada a uma posição (position) ou a um destaque (highlightId).',
        'object.xor': 'A nota só pode estar associada a uma posição ou a um destaque, não aos dois.'
      })
  }),
  controller.createNote);

// US030 - listar notas (ordenadas por posição), opcionalmente só as de um destaque (?highlightId=...)
router.get('/',
  celebrate({
    params: publicationParams,
    query: Joi.object({ highlightId }).messages(unknownField)
  }),
  controller.getNotes);

// US030 - alterar o texto de uma nota
router.patch('/:id',
  celebrate({
    params: noteParams,
    body: Joi.object({ text }).messages(unknownField)
  }),
  controller.updateNote);

// US030 - eliminar nota
router.delete('/:id',
  celebrate({ params: noteParams }),
  controller.deleteNote);

export default router;