// metadados obtidos a partir do ISBN (CATALOGO_BE, GET /api/Isbn/{isbn}, via OpenLibrary); só o isbn é garantido
export interface IsbnMetadata {
    isbn: string;
    title: string | null;
    authors: string[];
    publishYear: number | null;
    cover: string | null;
}
