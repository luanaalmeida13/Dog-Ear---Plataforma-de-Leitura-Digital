import * as repo from '../repositories/highlight.repository.js';
import * as readerRepo from '../repositories/reader.repository.js';
import * as libraryItemRepo from '../repositories/libraryItem.repository.js';
import * as noteRepo from '../repositories/note.repository.js';
import * as catalogo from './clients/catalogo-be.client.js';
import { BadRequestException, NotFoundException } from '../utils/exceptions.js';
import { toDetail, toListing } from '../models/DTO/highlight.dto.js';

async function ensureReaderExists(readerId) {
  if (!(await readerRepo.findById(readerId))) {
    throw new NotFoundException(`O leitor com id=${readerId} não existe.`);
  }
}

// a publicação tem de estar na biblioteca pessoal do leitor (US023 a vir em clutch)
async function requireLibraryItem(readerId, publicationId) {
  const libraryItem = await libraryItemRepo.findByReaderAndPublication(readerId, publicationId);
  if (!libraryItem) {
    throw new NotFoundException(`A publicação com id=${publicationId} não está na biblioteca do leitor com id=${readerId}.`);
  }
  return libraryItem;
}

// a publicação tem de estar no catálogo (PUBLICADA) e o seu tipo tem de admitir destaques
async function requireHighlightablePublication(publicationId) {
  const publication = await catalogo.getCatalogPublicationById(publicationId);
  const publicationType = await catalogo.getPublicationTypeByValue(publication.publicationType);
  if (!publicationType.allowsHighlights) {
    throw new BadRequestException(`O tipo de publicação ${publicationType.designation} não admite destaques.`);
  }
  return publication;
}

// a posição tem de estar entre 1 e a extensão da publicação (o mínimo também é validado no modelo)
function validatePosition(position, publication) {
  if (position < 1 || position > publication.extension) {
    throw new BadRequestException(`A posição ${position} é inválida: tem de estar entre 1 e ${publication.extension}.`);
  }
}

// US029 - criar um destaque numa publicação
export async function createHighlight(readerId, publicationId, { position, text, color }) {
  await ensureReaderExists(readerId);
  await requireLibraryItem(readerId, publicationId);
  const publication = await requireHighlightablePublication(publicationId);
  validatePosition(position, publication);

  try {
    return toDetail(await repo.create({ reader: readerId, publicationId, position, text, color }));
  } catch (e) {
    // só as mensagens (em PT) de cada campo, sem o prefixo "Highlight validation failed" do mongoose
    if (e.name === 'ValidationError') throw new BadRequestException(Object.values(e.errors).map((err) => err.message).join(' '));
    throw e; //anything else is a server error
  }
}

// US029 - listar os destaques do leitor numa publicação, ordenados por posição
export async function getHighlights(readerId, publicationId) {
  await ensureReaderExists(readerId);
  return (await repo.findByReaderAndPublication(readerId, publicationId)).map(toListing);
}

// US029 - eliminar um destaque do leitor
export async function deleteHighlight(readerId, publicationId, id) {
  await ensureReaderExists(readerId);
  const highlight = await repo.findByIdAndReaderAndPublication(id, readerId, publicationId);
  if (!highlight) {
    throw new NotFoundException(`O destaque com id=${id} não existe para o leitor com id=${readerId} na publicação com id=${publicationId}.`);
  }
  await noteRepo.deleteByHighlight(id);   // US030: as notas do destaque também são eliminadas
  await repo.deleteById(id);
}