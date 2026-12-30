// US056 - dados para registar um tipo de publicação (CATALOGO_BE, POST /api/PublicationTypes)
// extensionUnit: Page ou Minute; acceptedFormats: EPUB, PDF, MP3, ...
export interface NewPublicationType {
    designation: string;
    extensionUnit: string;
    allowsHighlights: boolean;
    acceptedFormats: string[];
}
