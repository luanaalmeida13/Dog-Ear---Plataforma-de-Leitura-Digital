// avaliação do leitor a uma publicação (LEITURA_BE, US031/US032/US048)
export interface Review {
    id: string;
    readerId: string;
    publicationId: number;
    rating: number;                     // 1 a 5
    comment: ReviewComment | null;      // null -> avaliação sem comentário
    reviewDate: string;
}

// comentário da avaliação: só fica visível aos outros leitores depois de APROVADO por um curador
export interface ReviewComment {
    text: string;
    hasSpoilers: boolean;
    status: string;                     // PENDENTE, APROVADO ou REJEITADO
    rejectionReason?: string;           // só nos comentários REJEITADOS
}