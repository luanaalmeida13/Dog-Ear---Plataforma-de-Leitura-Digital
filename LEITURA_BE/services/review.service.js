import * as repo from '../repositories/review.repository.js';
import * as readerRepo from '../repositories/reader.repository.js';
import * as libraryItemRepo from '../repositories/libraryItem.repository.js';
import { ReadingStatus } from '../models/libraryItem.js';
import { CommentStatus } from '../models/review.js';
import { BadRequestException, ConflictException, NotFoundException } from '../utils/exceptions.js';
import { toDetail, toPendingComment, toPublicComment, toPublicationRating } from '../models/DTO/review.dto.js';

async function ensureReaderExists(readerId) {
  if (!(await readerRepo.findById(readerId))) {
    throw new NotFoundException(`O leitor com id=${readerId} não existe.`);
  }
}

// a publicação tem de estar na biblioteca pessoal do leitor (o item da biblioteca tem o estado de leitura)
async function requireLibraryItem(readerId, publicationId) {
  const libraryItem = await libraryItemRepo.findByReaderAndPublication(readerId, publicationId);
  if (!libraryItem) {
    throw new NotFoundException(`A publicação com id=${publicationId} não está na biblioteca do leitor com id=${readerId}.`);
  }
  return libraryItem;
}

const alreadyReviewed = (readerId, publicationId) =>
  new ConflictException(`O leitor com id=${readerId} já avaliou a publicação com id=${publicationId}.`);

// só as mensagens (em PT) de cada campo, sem o prefixo "Review validation failed" do mongoose
function toBadRequest(e) {
  if (e.name === 'ValidationError') return new BadRequestException(Object.values(e.errors).map((err) => err.message).join(' '));
  return e; //anything else is a server error
}

// US031 - avaliar uma publicação cuja leitura foi concluída (classificação 1 a 5 e comentário opcional)
export async function createReview(readerId, publicationId, { rating, comment, hasSpoilers }) {
  await ensureReaderExists(readerId);
  const libraryItem = await requireLibraryItem(readerId, publicationId);

  if (libraryItem.readingStatus !== ReadingStatus.FINISHED) {
    throw new ConflictException(`A leitura da publicação com id=${publicationId} ainda não foi concluída (estado atual: ${libraryItem.readingStatus}).`);
  }
  if (await repo.findByReaderAndPublication(readerId, publicationId)) {
    throw alreadyReviewed(readerId, publicationId);
  }

  try {
    return toDetail(await repo.create({
      reader: readerId,
      publicationId,
      rating,
      // o comentário é opcional e fica sempre PENDENTE até ser moderado por um curador
      comment: comment ? { text: comment, hasSpoilers: hasSpoilers ?? false, status: CommentStatus.PENDING } : null
    }));
  } catch (e) {
    if (e.code === 11000) throw alreadyReviewed(readerId, publicationId);   // pedidos simultâneos (índice único)
    throw toBadRequest(e);
  }
}

// US031 - consultar a avaliação do leitor a uma publicação
// (não exige que a publicação ainda esteja na biblioteca: a avaliação mantém-se depois de a remover)
export async function getReview(readerId, publicationId) {
  await ensureReaderExists(readerId);
  const review = await repo.findByReaderAndPublication(readerId, publicationId);
  if (!review) {
    throw new NotFoundException(`O leitor com id=${readerId} não avaliou a publicação com id=${publicationId}.`);
  }
  return toDetail(review);
}
// US032 - alterar a avaliação de um leitor a uma publicação
// Se o comentário for alterado (ou adicionado), volta ao estado PENDENTE
export async function updateReview(readerId, publicationId, { rating, comment, hasSpoilers }) {
  await ensureReaderExists(readerId);
  
  const review = await repo.findByReaderAndPublication(readerId, publicationId);
  if (!review) {
    throw new NotFoundException(`O leitor com id=${readerId} não avaliou a publicação com id=${publicationId}.`);
  }

  // 1. Atualizar a classificação (rating), se fornecida
  if (rating !== undefined) {
    review.rating = rating;
  }

  // 2. Atualizar o comentário
  if (comment !== undefined) {
    if (comment === null || comment.trim() === '') {
      // Se for passado null ou string vazia, remove o comentário
      review.comment = null;
    } else {
      const newText = comment.trim();
      // Verifica se o texto do comentário realmente mudou
      const isTextModified = !review.comment || review.comment.text !== newText;
      
      // Se o texto mudou, o estado passa a PENDENTE; se não mudou, mantém o estado atual[cite: 6]
      const status = isTextModified ? CommentStatus.PENDING : review.comment.status;

      review.comment = {
        text: newText,
        hasSpoilers: hasSpoilers ?? review.comment?.hasSpoilers ?? false,
        status
      };
    }
  } else if (hasSpoilers !== undefined && review.comment) {
    // Se apenas a flag de spoilers foi alterada (sem mexer no texto do comentário)
    review.comment.hasSpoilers = hasSpoilers;
  }

  try {
    const updatedReview = await repo.update(review);
    return toDetail(updatedReview);
  } catch (e) {
    throw toBadRequest(e);
  }
}

// US032 - eliminar a avaliação de um leitor a uma publicação
export async function deleteReview(readerId, publicationId) {
  await ensureReaderExists(readerId);

  const review = await repo.findByReaderAndPublication(readerId, publicationId);
  if (!review) {
    throw new NotFoundException(`O leitor com id=${readerId} não avaliou a publicação com id=${publicationId}.`);
  }

  await repo.remove(readerId, publicationId); // ou repo.delete(review._id), conforme a convenção do teu repo
}

// US033
export async function getPendingComments() {
  const reviews = await repo.findPendingComments();
  return reviews.map(toPendingComment);
}

// Aprovar ou rejeitar um comentário
export async function moderateComment(reviewId, status, rejectionReason) {
  const review = await repo.findById(reviewId);

  if (!review) {
    throw new NotFoundException(`A avaliação com id=${reviewId} não existe.`);
  }

  if (!review.comment) {
    throw new BadRequestException(`A avaliação com id=${reviewId} não tem comentário.`);
  }

  // Motivo é obrigatório ao rejeitar
  if (status === CommentStatus.REJECTED && (!rejectionReason || !rejectionReason.trim())) {
    throw new BadRequestException('É obrigatório indicar o motivo da rejeição.');
  }

  review.comment.status = status;
  if (status === CommentStatus.REJECTED) {
    review.comment.rejectionReason = rejectionReason.trim();
  } else {
    review.comment.rejectionReason = undefined;
  }

  return toDetail(await repo.save(review));
}

// US034 - Obter média de classificações e comentários aprovados de uma publicação
export async function getPublicationReviewsSummary(publicationId) {
  const stats = await repo.getPublicationStats(publicationId);
  const approvedReviews = await repo.findApprovedCommentsByPublication(publicationId);

  return {
    publicationId: Number(publicationId),
    averageRating: stats.averageRating,
    totalReviews: stats.totalReviews,
    comments: approvedReviews.map(toPublicComment)
  };
}
// US037 - classificação média de várias publicações, para o catálogo do CATALOGO_BE
// (como na US034, conta todas as avaliações; as publicações sem avaliações ficam com média 0)
export async function getPublicationsRatings(publicationIds) {
  const stats = await repo.getStatsByPublications(publicationIds);
  const statsById = new Map(stats.map(s => [s._id, s]));
  return publicationIds.map(id => toPublicationRating(id, statsById.get(id)));
}
