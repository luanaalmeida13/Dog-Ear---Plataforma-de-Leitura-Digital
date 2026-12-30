// comentário aprovado de uma publicação, mostrado publicamente (LEITURA_BE)
export interface PublicComment {
    id: string;
    rating: number;
    comment: string;
    hasSpoilers: boolean;
    reviewDate: string;
}
