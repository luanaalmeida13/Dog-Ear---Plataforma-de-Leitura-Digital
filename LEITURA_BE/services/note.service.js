import * as repo from '../repositories/note.repository.js';
import * as readerRepo from '../repositories/reader.repository.js';
import * as libraryItemRepo from '../repositories/libraryItem.repository.js';
import * as highlightRepo from '../repositories/highlight.repository.js';
import { BadRequestException, NotFoundException } from '../utils/exceptions.js';
import { toDetail, toListing } from '../models/DTO/note.dto.js';

async function ensureReaderExists(readerId) {
  if (!(await readerRepo.findById(readerId))) {
    throw new NotFoundException(`O leitor com id=${readerId} não existe.`);
  }
}

// a publicação tem de estar na biblioteca pessoal do leitor (o item da biblioteca tem a extensão da publicação)
async function requireLibraryItem(readerId, publicationId) {
  const libraryItem = await libraryItemRepo.findByReaderAndPublication(readerId, publicationId);
  if (!libraryItem) {
    throw new NotFoundException(`A publicação com id=${publicationId} não está na biblioteca do leitor com id=${readerId}.`);
  }
  return libraryItem;
}

// o destaque tem de existir para este leitor e publicação (US029)
async function requireHighlight(highlightId, readerId, publicationId) {
  const highlight = await highlightRepo.findByIdAndReaderAndPublication(highlightId, readerId, publicationId);
  if (!highlight) {
    throw new NotFoundException(`O destaque com id=${highlightId} não existe para o leitor com id=${readerId} na publicação com id=${publicationId}.`);
  }
  return highlight;
}

// a nota tem de existir para este leitor e publicação
async function requireNote(id, readerId, publicationId) {
  const note = await repo.findByIdAndReaderAndPublication(id, readerId, publicationId);
  if (!note) {
    throw new NotFoundException(`A nota com id=${id} não existe para o leitor com id=${readerId} na publicação com id=${publicationId}.`);
  }
  return note;
}

// a posição tem de estar entre 1 e a extensão da publicação (o mínimo também é validado no modelo)
function validatePosition(position, libraryItem) {
  if (position < 1 || position > libraryItem.extension) {
    throw new BadRequestException(`A posição ${position} é inválida: tem de estar entre 1 e ${libraryItem.extension}.`);
  }
}

// só as mensagens (em PT) de cada campo, sem o prefixo "Note validation failed" do mongoose
function toBadRequest(e) {
  if (e.name === 'ValidationError') return new BadRequestException(Object.values(e.errors).map((err) => err.message).join(' '));
  return e; //anything else is a server error
}

// US030 - criar uma nota associada a uma posição ou a um destaque
export async function createNote(readerId, publicationId, { text, position, highlightId }) {
  await ensureReaderExists(readerId);
  const libraryItem = await requireLibraryItem(readerId, publicationId);

  if (highlightId) {
    // nota de destaque: a posição é a do destaque
    position = (await requireHighlight(highlightId, readerId, publicationId)).position;
  } else {
    validatePosition(position, libraryItem);
  }

  try {
    return toDetail(await repo.create({ reader: readerId, publicationId, highlight: highlightId ?? null, position, text }));
  } catch (e) {
    throw toBadRequest(e);
  }
}

// US030 - listar as notas do leitor numa publicação (opcionalmente só as de um destaque), ordenadas por posição
export async function getNotes(readerId, publicationId, { highlightId } = {}) {
  await ensureReaderExists(readerId);
  const filter = highlightId ? { highlight: highlightId } : {};
  return (await repo.findByReaderAndPublication(readerId, publicationId, filter)).map(toListing);
}

// US030 - alterar o texto de uma nota, registando a data da última alteração
export async function updateNote(readerId, publicationId, id, { text }) {
  await ensureReaderExists(readerId);
  await requireNote(id, readerId, publicationId);

  try {
    return toDetail(await repo.updateById(id, { text, lastModifiedDate: new Date() }));
  } catch (e) {
    throw toBadRequest(e);
  }
}

// US030 - eliminar uma nota do leitor
export async function deleteNote(readerId, publicationId, id) {
  await ensureReaderExists(readerId);
  await requireNote(id, readerId, publicationId);
  await repo.deleteById(id);
}