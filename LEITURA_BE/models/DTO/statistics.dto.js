// arredonda a 2 casas decimais (percentagens)
const round2 = (n) => Math.round(n * 100) / 100;

// estatísticas de leitura de uma publicação da editora (US035)
// stats = resultado da agregação dos itens das bibliotecas (undefined -> a publicação não está em nenhuma biblioteca)
export const toPublicationStatistics = (publication, stats) => ({
  publicationId: publication.publicationId,
  title: publication.title,
  status: publication.status,
  readers: stats?.readers ?? 0,                                                  // nº de leitores com a publicação na biblioteca
  averagePercentRead: stats ? round2(stats.averagePercentRead) : 0,              // percentagem média lida
  completionRate: stats ? round2(stats.finished / stats.readers * 100) : 0       // % de leitores que concluíram a leitura
});

// resposta da US035: totais da editora e o detalhe de cada publicação
export const toPublisherStatistics = (publisherId, publications, totals) => ({
  publisherId: Number(publisherId),
  totalPublications: publications.length,
  totalReaders: totals.readers,
  averagePercentRead: totals.readers > 0 ? round2(totals.percentRead / totals.readers) : 0,
  completionRate: totals.readers > 0 ? round2(totals.finished / totals.readers * 100) : 0,
  publications
});
