// género (CATALOGO_BE, GET /api/Genres); só os ativos podem ser usados em novas submissões
export interface Genre {
    genreId: number;
    designation: string;
    isActive: boolean;
}
