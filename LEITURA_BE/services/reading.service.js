import * as libraryItemRepo from '../repositories/libraryItem.repository.js';
import * as readerRepo from '../repositories/reader.repository.js';
import { BadRequestException, ConflictException, NotFoundException } from '../utils/exceptions.js';
import { ReadingStatus } from '../models/libraryItem.js';
import { toPage } from '../models/DTO/reading.dto.js';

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

// texto da página: o CATALOGO_BE só guarda o ficheiro (url) e a extensão da publicação, não o conteúdo de cada página,
// por isso o texto é gerado a partir do título e da posição (pressuposto a confirmar com o cliente)
function pageText(item, position) {
  return `«${item.title}» — página ${position} de ${item.extension}.`;
}

// novo estado da leitura: CONCLUÍDA quando chega ao fim; EM LEITURA quando começa;
// uma leitura CONCLUÍDA continua CONCLUÍDA mesmo que o leitor volte atrás (já pode ter avaliado a publicação - US031)
function nextStatus(currentStatus, position, extension) {
  if (position === extension) return ReadingStatus.FINISHED;
  if (currentStatus === ReadingStatus.TO_READ) return ReadingStatus.READING;
  return currentStatus;
}

// lê a página indicada: atualiza a posição atual, a data da última leitura e o estado da leitura
async function readPosition(item, position) {
  const updated = await libraryItemRepo.updateProgress(item._id, {
    currentPosition: position,
    lastReadDate: new Date(),
    readingStatus: nextStatus(item.readingStatus, position, item.extension)
  });
  return toPage(updated, pageText(updated, position));
}

// US027 - ler a página seguinte (step = +1) ou a anterior (step = -1)
async function turnPage(readerId, publicationId, step) {
  await ensureReaderExists(readerId);
  const item = await requireLibraryItem(readerId, publicationId);

  const position = item.currentPosition + step;   // posição 0 = ainda não começou a ler
  if (position > item.extension) {
    throw new ConflictException(`Já está na última página (${item.extension}) da publicação.`);
  }
  if (position < 1) {
    throw new ConflictException(item.currentPosition === 0
      ? 'A leitura ainda não começou: não existe página anterior.'
      : 'Já está na primeira página da publicação.');
  }
  return readPosition(item, position);
}

export async function readNextPage(readerId, publicationId) {
  return turnPage(readerId, publicationId, +1);
}

export async function readPreviousPage(readerId, publicationId) {
  return turnPage(readerId, publicationId, -1);
}

// US046 (DOGEAR_FE) - consultar a página atual sem alterar o progresso (ao abrir o ecrã de leitura);
// se a leitura ainda não começou (posição 0), não há texto
export async function readCurrentPage(readerId, publicationId) {
  await ensureReaderExists(readerId);
  const item = await requireLibraryItem(readerId, publicationId);
  const text = item.currentPosition === 0 ? null : pageText(item, item.currentPosition);
  return toPage(item, text);
}

// US047 (DOGEAR_FE) - ir para a posição de um marcador, destaque ou nota
export async function readPageAt(readerId, publicationId, position) {
  await ensureReaderExists(readerId);
  const item = await requireLibraryItem(readerId, publicationId);
  if (position > item.extension) {
    throw new BadRequestException(`A posição tem de estar entre 1 e ${item.extension}.`);
  }
  return readPosition(item, position);
}