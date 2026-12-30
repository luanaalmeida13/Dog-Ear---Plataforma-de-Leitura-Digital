import * as repo from '../repositories/shelf.repository.js';
import * as readerRepo from '../repositories/reader.repository.js';
import * as libraryItemRepo from '../repositories/libraryItem.repository.js';
import { BadRequestException, ConflictException, NotFoundException } from '../utils/exceptions.js';
import { toShelf } from '../models/DTO/shelf.dto.js';

async function ensureReaderExists(readerId) {
  if (!(await readerRepo.findById(readerId))) {
    throw new NotFoundException(`O leitor com id=${readerId} não existe.`);
  }
}

// a estante tem de existir e pertencer ao leitor
async function requireShelf(readerId, id) {
  const shelf = await repo.findByIdAndReader(id, readerId);
  if (!shelf) {
    throw new NotFoundException(`A estante com id=${id} não existe para o leitor com id=${readerId}.`);
  }
  return shelf;
}

// o nome é único para cada leitor (sem distinguir maiúsculas)
async function ensureNameIsFree(readerId, name, exceptId = null) {
  if (await repo.findByReaderAndName(readerId, name, exceptId)) {
    throw new ConflictException(`Já existe uma estante com o nome "${name}".`);
  }
}

// erros do mongoose -> erros HTTP (11000 = índice único: dois pedidos ao mesmo tempo com o mesmo nome)
function translateError(e, name) {
  if (e.name === 'ValidationError') return new BadRequestException(Object.values(e.errors).map((err) => err.message).join(' '));
  if (e.code === 11000) return new ConflictException(`Já existe uma estante com o nome "${name}".`);
  return e;
}

// US026 - listar as estantes do leitor
export async function getShelves(readerId) {
  await ensureReaderExists(readerId);
  return (await repo.findByReader(readerId)).map(toShelf);
}

// US026 - criar uma estante
export async function createShelf(readerId, { name }) {
  await ensureReaderExists(readerId);
  await ensureNameIsFree(readerId, name);
  try {
    return toShelf(await repo.create({ reader: readerId, name }));
  } catch (e) {
    throw translateError(e, name);
  }
}

// US026 - renomear uma estante
export async function renameShelf(readerId, id, { name }) {
  await ensureReaderExists(readerId);
  await requireShelf(readerId, id);
  await ensureNameIsFree(readerId, name, id);
  try {
    return toShelf(await repo.updateName(id, name));
  } catch (e) {
    throw translateError(e, name);
  }
}

// US026 - eliminar uma estante; as publicações NÃO saem da biblioteca
export async function deleteShelf(readerId, id) {
  await ensureReaderExists(readerId);
  await requireShelf(readerId, id);
  await repo.deleteById(id);
}

// US026 - adicionar à estante uma publicação da biblioteca do leitor
export async function addPublication(readerId, id, publicationId) {
  await ensureReaderExists(readerId);
  const shelf = await requireShelf(readerId, id);
  if (!(await libraryItemRepo.findByReaderAndPublication(readerId, publicationId))) {
    throw new NotFoundException(`A publicação com id=${publicationId} não está na biblioteca do leitor com id=${readerId}.`);
  }
  if (shelf.publicationIds.includes(publicationId)) {
    throw new ConflictException(`A publicação com id=${publicationId} já está na estante "${shelf.name}".`);
  }
  return toShelf(await repo.addPublication(id, publicationId));
}

// US026 - retirar uma publicação da estante (continua na biblioteca)
export async function removePublication(readerId, id, publicationId) {
  await ensureReaderExists(readerId);
  const shelf = await requireShelf(readerId, id);
  if (!shelf.publicationIds.includes(publicationId)) {
    throw new NotFoundException(`A publicação com id=${publicationId} não está na estante "${shelf.name}".`);
  }
  await repo.removePublication(id, publicationId);
}