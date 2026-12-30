import { PublicComment } from "./public-comment";

// classificação média e comentários aprovados de uma publicação (LEITURA_BE, GET /api/publications/{id}/reviews/summary)
export interface ReviewsSummary {
    publicationId: number;
    averageRating: number;
    totalReviews: number;
    comments: PublicComment[];
}
