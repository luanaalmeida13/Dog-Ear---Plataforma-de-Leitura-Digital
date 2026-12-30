// publicação tal como aparece no catálogo (CATALOGO_BE, GET /api/Catalog)
export interface CatalogItem {
    publicationId: number;
    cover: string;
    title: string;
    authors: string[];
    publicationType: string;
    averageRating: number | null;
    totalReviews: number | null;
    includedInPlan: boolean | null;     // só vem preenchido quando a pesquisa indica o readerId
}
