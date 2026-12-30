import * as repo from '../repositories/bookmark.repository.js';
import * as readerRepo from '../repositories/reader.repository.js';
import * as libraryItemRepo from '../repositories/libraryItem.repository.js';
import { BadRequestException, ConflictException, NotFoundException } from '../utils/exceptions.js';
import { toBookmark } from '../models/DTO/bookmark.dto.js';

async function ensureReaderExists(readerId) {
  if (!(await readerRepo.findById(readerId))) {
    throw new NotFoundException(`O leitor com id=${readerId} não existe.`);
  }
}

// a publicação tem de estar na biblioteca pessoal do leitor (US023)
async function requireLibraryItem(readerId, publicationId) {
  const libraryItem = await libraryItemRepo.findByReaderAndPublication(readerId, publicationId);
  if (!libraryItem) {
    throw new NotFoundException(`A publicação com id=${publicationId} não está na biblioteca do leitor com id=${readerId}.`);
  }
  return libraryItem;
}

// posição válida: entre 1 e a extensão da publicação (nº de páginas ou de minutos, guardada na biblioteca)
function validatePosition(position, libraryItem) {
  if (position < 1 || position > libraryItem.extension) {
    throw new BadRequestException(`A posição ${position} é inválida: tem de estar entre 1 e ${libraryItem.extension}.`);
  }
}

// US028 - criar um marcador numa publicação da biblioteca (posição válida e etiqueta opcional)
export async function createBookmark(readerId, publicationId, { position, label }) {
  await ensureReaderExists(readerId);
  const libraryItem = await requireLibraryItem(readerId, publicationId);
  validatePosition(position, libraryItem);

  // não faz sentido ter dois marcadores na mesma posição da mesma publicação
  if (await repo.findByReaderAndPublicationAndPosition(readerId, publicationId, position)) {
    throw new ConflictException(`Já existe um marcador na posição ${position} desta publicação.`);
  }

  try {
    return toBookmark(await repo.create({ reader: readerId, publicationId, position, label }));
  } catch (e) {
    // só as mensagens (em PT) de cada campo, sem o prefixo "Bookmark validation failed" do mongoose
    if (e.name === 'ValidationError') throw new BadRequestException(Object.values(e.errors).map((err) => err.message).join(' '));
    throw e;
  }
}

// US028 - listar os marcadores do leitor numa publicação, ordenados por posição
export async function getBookmarks(readerId, publicationId) {
  await ensureReaderExists(readerId);
  await requireLibraryItem(readerId, publicationId);
  return (await repo.findByReaderAndPublication(readerId, publicationId)).map(toBookmark);
}

// US028 - eliminar um marcador do leitor
export async function deleteBookmark(readerId, publicationId, id) {
  await ensureReaderExists(readerId);
  const bookmark = await repo.findByIdAndReaderAndPublication(id, readerId, publicationId);
  if (!bookmark) {
    throw new NotFoundException(`O marcador com id=${id} não existe para o leitor com id=${readerId} na publicação com id=${publicationId}.`);
  }
  await repo.deleteById(id);
}