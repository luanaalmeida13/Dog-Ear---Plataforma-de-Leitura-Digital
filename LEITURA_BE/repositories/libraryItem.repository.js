import { LibraryItem, ReadingStatus } from '../models/libraryItem.js';

export async function create(data) {
  return LibraryItem.create(data);
}

export async function findByReader(readerId, filter = {}) {
  return LibraryItem.find({ reader: readerId, ...filter }).sort({ addedDate: -1 }).lean();
}

export async function findByReaderAndPublication(readerId, publicationId) {
  return LibraryItem.findOne({ reader: readerId, publicationId }).lean();
}

export async function countByReader(readerId) {
  return LibraryItem.countDocuments({ reader: readerId });
}

export async function deleteByReaderAndPublication(readerId, publicationId) {
  return LibraryItem.findOneAndDelete({ reader: readerId, publicationId }).lean();
}

// US027 - guardar o progresso de leitura (posição atual, data da última leitura e estado)
export async function updateProgress(id, { currentPosition, lastReadDate, readingStatus }) {
  return LibraryItem.findByIdAndUpdate(
    id,
    { currentPosition, lastReadDate, readingStatus },
    { returnDocument: 'after', runValidators: true }
  ).lean();
}

// US035 - estatísticas de leitura por publicação: nº de leitores (itens nas bibliotecas), soma das percentagens lidas
// e nº de leituras CONCLUÍDAS; só aparecem as publicações que estão na biblioteca de pelo menos um leitor
export async function getReadingStatsByPublications(publicationIds) {
  return LibraryItem.aggregate([
    { $match: { publicationId: { $in: publicationIds } } },
    {
      $group: {
        _id: '$publicationId',
        readers: { $sum: 1 },
        averagePercentRead: {
          $avg: {
            $cond: [
              { $gt: ['$extension', 0] },
              { $multiply: [{ $divide: ['$currentPosition', '$extension'] }, 100] },
              0
            ]
          }
        },
        finished: { $sum: { $cond: [{ $eq: ['$readingStatus', ReadingStatus.FINISHED] }, 1, 0] } }
      }
    }
  ]);
}

// US036 - nº de leitores que têm a publicação na biblioteca pessoal
export async function countByPublication(publicationId) {
  return LibraryItem.countDocuments({ publicationId });
}
