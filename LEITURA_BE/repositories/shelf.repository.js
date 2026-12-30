import { Shelf } from '../models/shelf.js';

// US026 - criar uma estante
export async function create(data) {
  return await Shelf.create(data);
}

// US026 - estantes do leitor, por ordem alfabética
export async function findByReader(readerId) {
  return Shelf.find({ reader: readerId }).sort({ name: 1 }).lean();
}

// uma estante só é encontrada se pertencer ao leitor indicado (também usado pela US024)
export async function findByIdAndReader(id, readerId) {
  return Shelf.findOne({ _id: id, reader: readerId }).lean();
}

// US026 - procura uma estante do leitor com este nome, sem distinguir maiúsculas ('Favoritos' = 'favoritos');
// exceptId serve para ignorar a própria estante quando se está a renomear
export async function findByReaderAndName(readerId, name, exceptId = null) {
  const filter = { reader: readerId, name };
  if (exceptId) filter._id = { $ne: exceptId };
  return Shelf.findOne(filter).collation({ locale: 'pt', strength: 2 }).lean();
}

// US026 - renomear
export async function updateName(id, name) {
  return Shelf.findByIdAndUpdate(id, { name }, { returnDocument: 'after', runValidators: true }).lean();
}

// US026 - eliminar (só a estante; as publicações continuam na biblioteca)
export async function deleteById(id) {
  return Shelf.findByIdAndDelete(id).lean();
}

// US026 - adicionar uma publicação à estante ($addToSet não deixa repetir)
export async function addPublication(id, publicationId) {
  return Shelf.findByIdAndUpdate(id, { $addToSet: { publicationIds: publicationId } }, { returnDocument: 'after' }).lean();
}

// US026 - retirar uma publicação da estante
export async function removePublication(id, publicationId) {
  return Shelf.findByIdAndUpdate(id, { $pull: { publicationIds: publicationId } }, { returnDocument: 'after' }).lean();
}

// retira a publicação de todas as estantes do leitor (US025)
export async function removePublicationFromAll(readerId, publicationId) {
  return Shelf.updateMany({ reader: readerId }, { $pull: { publicationIds: publicationId } });
}