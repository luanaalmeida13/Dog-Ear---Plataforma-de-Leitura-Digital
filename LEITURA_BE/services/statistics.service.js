import * as libraryItemRepo from '../repositories/libraryItem.repository.js';
import * as catalogo from './clients/catalogo.WebService.js';
import { toPublicationStatistics, toPublisherStatistics } from '../models/DTO/statistics.dto.js';

// PublicationStatus do CATALOGO_BE: só as PUBLICADAS e as RETIRADAS podem ter estado em bibliotecas de leitores
// (as SUBMETIDAS e as REJEITADAS nunca foram adicionadas a uma biblioteca, por isso não entram nas estatísticas)
const READABLE_STATUSES = ['Published', 'Withdrawn'];

// US035 - estatísticas de leitura das publicações de uma editora: nº de leitores, percentagem média lida e taxa de conclusão
// (ainda não há autenticação no projeto: a editora é indicada pelo seu PublisherId do CATALOGO_BE)
export async function getPublisherStatistics(publisherId) {
  // 404 se a editora não existir no CATALOGO_BE
  const publications = (await catalogo.getPublicationsByPublisher(publisherId))
    .filter(p => READABLE_STATUSES.includes(p.status));

  const stats = await libraryItemRepo.getReadingStatsByPublications(publications.map(p => p.publicationId));
  const statsById = new Map(stats.map(s => [s._id, s]));

  // os totais da editora pesam cada leitura (item da biblioteca) por igual, e não cada publicação
  const totals = { readers: 0, percentRead: 0, finished: 0 };
  for (const s of stats) {
    totals.readers += s.readers;
    totals.percentRead += s.averagePercentRead * s.readers;
    totals.finished += s.finished;
  }

  const items = publications
    .map(p => toPublicationStatistics(p, statsById.get(p.publicationId)))
    .sort((a, b) => b.readers - a.readers);                  // as mais lidas primeiro
  return toPublisherStatistics(publisherId, items, totals);
}
