import { Review, CommentStatus } from '../models/review.js';

export async function create(data) {
  return await Review.create(data);
}

// avaliação de um leitor a uma publicação (cada leitor tem no máximo uma por publicação)
export async function findByReaderAndPublication(readerId, publicationId) {
  return await Review.findOne({ reader: readerId, publicationId }).lean();
}

// US032
export async function findById(id) {
  return await Review.findById(id);
}

// recebe a avaliação já alterada pelo serviço e grava-a
export async function update(review) {
  return await Review.findByIdAndUpdate(
    review._id,
    review,
    { new: true, runValidators: true }
  );
}

export async function remove(readerId, publicationId) {
  return await Review.findOneAndDelete({ reader: readerId, publicationId });
}

//US033
export const findPendingComments = async () =>
  await Review.find({ 'comment.status': CommentStatus.PENDING })
    .populate('reader', 'name email')
    .sort({ reviewDate: -1 });

export const save = async (review) =>
  await review.save();

// US034 - Calcular média e total de avaliações de uma publicação
export async function getPublicationStats(publicationId) {
  const stats = await Review.aggregate([
    { $match: { publicationId: Number(publicationId) } },
    {
      $group: {
        _id: '$publicationId',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 }
      }
    }
  ]);

  if (stats.length === 0) {
    return { averageRating: 0, totalReviews: 0 };
  }

  return {
    averageRating: Number(stats[0].averageRating.toFixed(2)),
    totalReviews: stats[0].totalReviews
  };
}

// US034 - Obter comentários aprovados de uma publicação
export async function findApprovedCommentsByPublication(publicationId) {
  return await Review.find({
    publicationId: Number(publicationId),
    'comment.status': CommentStatus.APPROVED
  }).sort({ reviewDate: -1 });
}

// US037 - classificação média e nº de avaliações de várias publicações (as que não têm avaliações não aparecem)
export async function getStatsByPublications(publicationIds) {
  return await Review.aggregate([
    { $match: { publicationId: { $in: publicationIds } } },
    {
      $group: {
        _id: '$publicationId',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 }
      }
    }
  ]);
}
