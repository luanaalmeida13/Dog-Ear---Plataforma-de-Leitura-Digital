// pedido de alteração de uma publicação PUBLICADA (CATALOGO_BE, POST /api/Publications/{id}/metadata-request)
// só o título e a sinopse podem ser alterados; fica pendente até o curador o aprovar ou rejeitar
export interface ChangeRequest {
    proposedTitle: string;
    proposedSynopsis: string;
}
