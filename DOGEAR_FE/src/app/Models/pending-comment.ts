// US053 - comentário pendente de moderação (GET /api/curator/comments/pending, LEITURA_BE)
export interface PendingComment {
    id: string;
    publicationId: number;
    reader: { id: string; name: string; email: string } | string;   // string quando o leitor já não existe
    rating: number;
    comment: {
        text: string;
        hasSpoilers: boolean;
        status: string;
    };
    reviewDate: string;
}
