import { Highlight } from '../models/highlight.js';

export async function create(data) {
  return await Highlight.create(data);
}

// destaques de um leitor numa publicação, ordenados por posição (e, na mesma posição, pelo mais antigo)
export async function findByReaderAndPublication(readerId, publicationId) {
  return await Highlight.find({ reader: readerId, publicationId })
    .sort({ position: 1, creationDate: 1 })
    .lean();
}

// um destaque só é encontrado se pertencer ao leitor e à publicação indicados (também usado pela US030)
export async function findByIdAndReaderAndPublication(id, readerId, publicationId) {
  return await Highlight.findOne({ _id: id, reader: readerId, publicationId }).lean();
}

export async function deleteById(id) {
  return await Highlight.findByIdAndDelete(id).lean();
}

// destaques de uma publicação do leitor (para a US025, ao remover a publicação da biblioteca)
export async function deleteByReaderAndPublication(readerId, publicationId) {
  return await Highlight.deleteMany({ reader: readerId, publicationId });
}