import * as service from '../services/review.service.js';

export async function createReview(req, res) {
  const { readerId, publicationId } = req.params;
  const created = await service.createReview(readerId, publicationId, req.body);
  res.status(201)
    .location(`/api/readers/${readerId}/publications/${publicationId}/reviews`)
    .json(created);
}

export async function getReview(req, res) {
  res.json(await service.getReview(req.params.readerId, req.params.publicationId));
}

export async function updateReview(req, res, next) {
  try {
    const readerId = req.params.readerId;
    const publicationId = Number(req.params.publicationId);
    const { rating, comment, hasSpoilers } = req.body;

    const updatedReview = await service.updateReview(readerId, publicationId, {
      rating,
      comment,
      hasSpoilers
    });

    res.status(200).json(updatedReview);
  } catch (error) {
    next(error);
  }
}

// US032 - Eliminar a avaliação de um leitor a uma publicação
export async function deleteReview(req, res, next) {
  try {
    const readerId = req.params.readerId;
    const publicationId = Number(req.params.publicationId);

    await service.deleteReview(readerId, publicationId);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
// US033 - Listar comentários pendentes
export async function getPendingComments(req, res, next) {
  try {
    const comments = await service.getPendingComments();
    res.status(200).json(comments);
  } catch (error) {
    next(error);
  }
}

// US033 - Moderar comentário (Aprovar / Rejeitar)
export async function moderateComment(req, res, next) {
  try {
    const { reviewId } = req.params;
    const { status, rejectionReason } = req.body;

    const result = await service.moderateComment(reviewId, status, rejectionReason);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

// US034 - Obter resumo de avaliações e comentários aprovados de uma publicação
export async function getPublicationReviewsSummary(req, res, next) {
  try {
    const publicationId = Number(req.params.publicationId);
    const summary = await service.getPublicationReviewsSummary(publicationId);
    res.status(200).json(summary);
  } catch (error) {
    next(error);
  }
}
// US037 - classificação média de várias publicações (?ids=1,2,3)
export async function getPublicationsRatings(req, res) {
  const ids = [...new Set(req.query.ids.split(',').map(Number))];
  res.json(await service.getPublicationsRatings(ids));
}
