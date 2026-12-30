// tipo de publicação na listagem (CATALOGO_BE, GET /api/PublicationTypes); só os ativos podem ser usados em novas submissões
export interface PublicationType {
    publicationTypeId: number;
    designation: string;
    isActive: boolean;
}
