import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/review.controller.js';
import { CommentStatus } from '../models/review.js';

// montado em /api/readers/:readerId/publications/:publicationId/reviews (mergeParams para ter acesso aos ids)
const router = Router({ mergeParams: true });

const publicationParams = {
  readerId: Joi.string().hex().length(24).required()
    .messages({ '*': 'O readerId tem de ser um id com 24 caracteres hexadecimais.' }),
  publicationId: Joi.number().integer().min(1).required()
    .messages({ '*': 'O publicationId tem de ser um número inteiro positivo.' })
};

// US031 - avaliar uma publicação cuja leitura foi concluída
router.post('/',
  celebrate({
    params: publicationParams,
    body: Joi.object({
      rating: Joi.number().integer().min(1).max(5).required()
        .messages({ '*': 'A classificação (rating) é obrigatória e tem de ser um número inteiro entre 1 e 5.' }),
      comment: Joi.string().trim().min(1).max(1000)
        .messages({ '*': 'O comentário tem de ter entre 1 e 1000 caracteres.' }),
      hasSpoilers: Joi.boolean()
        .messages({ '*': 'O campo hasSpoilers tem de ser true ou false.' })
    }).with('hasSpoilers', 'comment')
      .messages({
        'object.unknown': 'O campo {#label} não é permitido.',
        'object.with': 'Só pode indicar spoilers (hasSpoilers) se escrever um comentário (comment).'
      })
  }),
  controller.createReview);

// US031 - consultar a avaliação do leitor à publicação
router.get('/',
  celebrate({ params: publicationParams }),
  controller.getReview);

// US032 
router.put('/',
  celebrate({
    params: publicationParams,
    body: Joi.object({
      rating: Joi.number().integer().min(1).max(5)
        .messages({ '*': 'A classificação (rating) tem de ser um número inteiro entre 1 e 5.' }),
      comment: Joi.string().trim().max(1000).allow('', null)
        .messages({ '*': 'O comentário não pode ter mais de 1000 caracteres.' }),
      hasSpoilers: Joi.boolean()
        .messages({ '*': 'O campo hasSpoilers tem de ser true ou false.' })
    }).min(1)
      .messages({
        'object.unknown': 'O campo {#label} não é permitido.',
        'object.min': 'Deve indicar pelo menos um campo para atualizar (rating, comment ou hasSpoilers).'
      })
  }),
  controller.updateReview);

// US032 - eliminar a avaliação do leitor à publicação
router.delete('/',
  celebrate({ params: publicationParams }),
  controller.deleteReview);

export default router;

// US033 - rotas do curador, montadas em /api/curator (ainda não há autenticação no projeto)
export const curatorRouter = Router();

// US033 - Listar comentários pendentes
curatorRouter.get('/comments/pending',
  controller.getPendingComments);

// US033 - Aprovar ou rejeitar comentário
curatorRouter.patch('/reviews/:reviewId/moderation',
  celebrate({
    params: {
      reviewId: Joi.string().hex().length(24).required()
        .messages({ '*': 'O reviewId tem de ser um ID de 24 caracteres hexadecimais.' })
    },
    body: Joi.object({
      status: Joi.string().valid(CommentStatus.APPROVED, CommentStatus.REJECTED).required()
        .messages({ '*': `O estado deve ser '${CommentStatus.APPROVED}' ou '${CommentStatus.REJECTED}'.` }),
      rejectionReason: Joi.string().trim().max(500)
        .messages({ '*': 'O motivo de rejeição não pode exceder 500 caracteres.' })
    })
  }),
  controller.moderateComment);

// US034 - consulta pública da classificação média e dos comentários aprovados de uma publicação,
// montada em /api/publications/:publicationId/reviews (não precisa de leitor: o utilizador não está autenticado)
export const publicReviewsRouter = Router({ mergeParams: true });

publicReviewsRouter.get('/summary',
  celebrate({
    params: {
      publicationId: Joi.number().integer().min(1).required()
        .messages({ '*': 'O publicationId tem de ser um número inteiro positivo.' })
    }
  }),
  controller.getPublicationReviewsSummary);

// US037 - classificação média de várias publicações, montado em /api/publications/ratings
// (pedido pelo CATALOGO_BE para mostrar a classificação média no catálogo; ex.: ?ids=1,2,3)
export const ratingsRouter = Router();

ratingsRouter.get('/',
  celebrate({
    query: Joi.object({
      ids: Joi.string().pattern(/^[1-9]\d*(,[1-9]\d*)*$/).required()
        .messages({ '*': 'O parâmetro ids é obrigatório e tem de ser uma lista de ids separados por vírgulas (ex.: 1,2,3).' })
    })
  }),
  controller.getPublicationsRatings);
