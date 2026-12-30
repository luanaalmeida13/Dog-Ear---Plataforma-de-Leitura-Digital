// filtros da pesquisa no catálogo (US038); um filtro vazio não filtra
export interface CatalogFilters {
    title: string;
    author: string;
    genre: string;
    publicationType: string;
    language: string;
}
