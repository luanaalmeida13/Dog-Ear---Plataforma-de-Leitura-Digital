// dados enviados pela editora para submeter uma publicação (CATALOGO_BE, POST /api/Publications)
// editionDate no formato AAAA-MM-DD; isbn OU issn + issueNumber (periódicas), nunca os dois
export interface NewPublication {
    publisherId: number;
    title: string;
    authorIds: number[];
    publicationTypeId: number;
    genreIds: number[];
    language: string;
    editionDate: string;
    synopsis: string;
    cover: string;
    file: string;
    extension: number;
    isbn: string | null;
    issn: string | null;
    issueNumber: number | null;
}
