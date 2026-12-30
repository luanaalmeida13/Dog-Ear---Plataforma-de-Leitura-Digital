// publicação na lista da editora (CATALOGO_BE, GET /api/Publications/publisher/{publisherId}[/status/{status}])
// status: Submitted, Published, Rejected ou Withdrawn; rejectionReason só quando foi rejeitada
export interface PublicationListing {
    publicationId: number;
    title: string;
    status: string;
    submissionDate: string;
    rejectionReason: string | null;
}
