// detalhe de um tipo de publicação (CATALOGO_BE, GET /api/PublicationTypes/{id})
// extensionUnit: Page ou Minute; acceptedFormats: EPUB, PDF, MP3, ...
export interface PublicationTypeDetail {
    publicationTypeId: number;
    designation: string;
    extensionUnit: string;
    allowsHighlights: boolean;
    acceptedFormats: string[];
    isActive: boolean;
}
