import { Bookmark } from '../models/bookmark.js';

// US028 - criar um marcador
export async function create(data) {
  return await Bookmark.create(data);
}

// US028 - marcadores de um leitor numa publicação, ordenados por posição (e, na mesma posição, pelo mais antigo)
export async function findByReaderAndPublication(readerId, publicationId) {
  return Bookmark.find({ reader: readerId, publicationId })
    .sort({ position: 1, creationDate: 1 })
    .lean();
}

// US028 - já existe um marcador do leitor nesta posição da publicação?
export async function findByReaderAndPublicationAndPosition(readerId, publicationId, position) {
  return Bookmark.findOne({ reader: readerId, publicationId, position }).lean();
}

// US028 - um marcador só é encontrado se pertencer ao leitor e à publicação indicados
export async function findByIdAndReaderAndPublication(id, readerId, publicationId) {
  return Bookmark.findOne({ _id: id, reader: readerId, publicationId }).lean();
}

// US028 - eliminar um marcador
export async function deleteById(id) {
  return Bookmark.findByIdAndDelete(id).lean();
}

// marcadores de uma publicação do leitor (para a US025, ao remover a publicação da biblioteca)
export async function deleteByReaderAndPublication(readerId, publicationId) {
  return await Bookmark.deleteMany({ reader: readerId, publicationId });
}