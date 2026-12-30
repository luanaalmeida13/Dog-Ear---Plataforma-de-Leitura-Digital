import { Note } from '../models/note.js';

export async function create(data) {
  return await Note.create(data);
}

// notas de um leitor numa publicação (o filtro permite ficar só com as de um destaque),
// ordenadas por posição (e, na mesma posição, pela mais antiga)
export async function findByReaderAndPublication(readerId, publicationId, filter = {}) {
  return await Note.find({ reader: readerId, publicationId, ...filter })
    .sort({ position: 1, creationDate: 1 })
    .lean();
}

// uma nota só é encontrada se pertencer ao leitor e à publicação indicados
export async function findByIdAndReaderAndPublication(id, readerId, publicationId) {
  return await Note.findOne({ _id: id, reader: readerId, publicationId }).lean();
}

export async function updateById(id, update) {
  return await Note.findByIdAndUpdate(id, update, {
    returnDocument: 'after',
    runValidators: true
  }).lean();
}

export async function deleteById(id) {
  return await Note.findByIdAndDelete(id).lean();
}

// notas de um destaque (usado pela US029 quando o destaque é eliminado)
export async function deleteByHighlight(highlightId) {
  return await Note.deleteMany({ highlight: highlightId });
}

// notas de uma publicação do leitor (para a US025, ao remover a publicação da biblioteca)
export async function deleteByReaderAndPublication(readerId, publicationId) {
  return await Note.deleteMany({ reader: readerId, publicationId });
}