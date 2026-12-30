// detalhe de uma publicação do catálogo (CATALOGO_BE, GET /api/Catalog/{id})
export interface CatalogDetail {
    publicationId: number;
    title: string;
    publisher: string;
    authors: string[];
    publicationType: string;
    genres: string[];
    language: string;
    editionDate: string;
    synopsis: string;
    cover: string;
    fileFormat: string;
    extension: number;
    extensionUnit: string;
    allowsHighlights: boolean;      // US047 - o tipo de publicação admite destaques
    isbn: string | null;
    issn: string | null;
    issueNumber: number | null;
    averageRating: number | null;
    totalReviews: number | null;
}
