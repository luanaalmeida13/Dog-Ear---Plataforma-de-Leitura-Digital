// avaliação de um leitor a uma publicação (resposta à criação e à consulta)
export const toDetail = (r) => ({
  id: String(r._id),
  readerId: String(r.reader),
  publicationId: r.publicationId,
  rating: r.rating,
  comment: r.comment
    ? {
        text: r.comment.text,
        hasSpoilers: r.comment.hasSpoilers,
        status: r.comment.status,
        rejectionReason: r.comment.rejectionReason
      }
    : null,                                                           // null -> avaliação sem comentário
  reviewDate: r.reviewDate
});
export const toPendingComment = (r) => ({
  id: String(r._id),
  publicationId: r.publicationId,
  reader: typeof r.reader === 'object' && r.reader !== null ? {
    id: String(r.reader._id),
    name: r.reader.name,
    email: r.reader.email
  } : String(r.reader),
  rating: r.rating,
  comment: {
    text: r.comment?.text,
    hasSpoilers: r.comment?.hasSpoilers,
    status: r.comment?.status
  },
  reviewDate: r.reviewDate
});
// US034 - comentário aprovado mostrado publicamente (sem dados pessoais do leitor nem estado de moderação)
export const toPublicComment = (r) => ({
  id: String(r._id),
  rating: r.rating,
  comment: r.comment.text,
  hasSpoilers: r.comment.hasSpoilers,
  reviewDate: r.reviewDate
});

// US037 - classificação média de uma publicação (stats = resultado da agregação; undefined -> sem avaliações)
export const toPublicationRating = (publicationId, stats) => ({
  publicationId,
  averageRating: stats ? Number(stats.averageRating.toFixed(2)) : 0,
  totalReviews: stats?.totalReviews ?? 0
});
