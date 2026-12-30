// publicação tal como a editora a vê (CATALOGO_BE, POST /api/Publications e GET /api/Publications/{id})
// status: Submitted, Published, Rejected ou Withdrawn; rejectionReason só quando foi rejeitada
// os ids (US050) servem para pré-preencher o formulário ao corrigir e voltar a submeter
export interface Publication {
    publicationId: number;
    title: string;
    publisher: string;
    authors: string[];
    authorIds: number[];
    publicationType: string;
    publicationTypeId: number;
    genres: string[];
    genreIds: number[];
    language: string;
    editionDate: string;
    synopsis: string;
    cover: string;
    file: string;
    fileFormat: string;
    extension: number;
    extensionUnit: string;
    isbn: string | null;
    issn: string | null;
    issueNumber: number | null;
    status: string;
    submissionDate: string;
    rejectionReason: string | null;
    approvalDate: string | null;
    approvedBy: string | null;
}
