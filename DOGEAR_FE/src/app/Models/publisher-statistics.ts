// estatísticas de leitura de uma publicação da editora (US035 da LEITURA_BE)
// status: Published ou Withdrawn (só estas podem estar em bibliotecas de leitores)
export interface PublicationStatistics {
    publicationId: number;
    title: string;
    status: string;
    readers: number;                // nº de leitores com a publicação na biblioteca
    averagePercentRead: number;     // percentagem média lida (0–100)
    completionRate: number;         // % de leitores que concluíram a leitura (0–100)
}

// estatísticas de leitura da editora (LEITURA_BE, GET /api/publishers/{publisherId}/statistics)
// publications vem ordenada pelas mais lidas; os totais pesam cada leitura por igual
export interface PublisherStatistics {
    publisherId: number;
    totalPublications: number;
    totalReaders: number;
    averagePercentRead: number;
    completionRate: number;
    publications: PublicationStatistics[];
}
