import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/shelf.controller.js';

// montado em /api/readers/:readerId/shelves (mergeParams para ter acesso ao readerId)
const router = Router({ mergeParams: true });

const readerParams = {
  readerId: Joi.string().hex().length(24).required()
    .messages({ '*': 'O readerId tem de ser um id com 24 caracteres hexadecimais.' })
};

const shelfParams = {
  ...readerParams,
  id: Joi.string().hex().length(24).required()
    .messages({ '*': 'O id da estante tem de ter 24 caracteres hexadecimais.' })
};

const publicationId = Joi.number().integer().min(1).required()
  .messages({ '*': 'O publicationId tem de ser um número inteiro positivo.' });

const nameBody = Joi.object({
  name: Joi.string().trim().min(1).max(100).required()
    .messages({ '*': 'O nome da estante é obrigatório e tem de ter entre 1 e 100 caracteres.' })
}).messages({ 'object.unknown': 'O campo {#label} não é permitido.' });

// US026 - listar as estantes
router.get('/',
  celebrate({ params: readerParams }),
  controller.getShelves);

// US026 - criar estante
router.post('/',
  celebrate({ params: readerParams, body: nameBody }),
  controller.createShelf);

// US026 - renomear estante
router.patch('/:id',
  celebrate({ params: shelfParams, body: nameBody }),
  controller.renameShelf);

// US026 - eliminar estante (as publicações continuam na biblioteca)
router.delete('/:id',
  celebrate({ params: shelfParams }),
  controller.deleteShelf);

// US026 - adicionar publicação da biblioteca à estante
router.post('/:id/publications',
  celebrate({
    params: shelfParams,
    body: Joi.object({ publicationId }).messages({ 'object.unknown': 'O campo {#label} não é permitido.' })
  }),
  controller.addPublication);

// US026 - retirar publicação da estante
router.delete('/:id/publications/:publicationId',
  celebrate({ params: { ...shelfParams, publicationId } }),
  controller.removePublication);

export default router;