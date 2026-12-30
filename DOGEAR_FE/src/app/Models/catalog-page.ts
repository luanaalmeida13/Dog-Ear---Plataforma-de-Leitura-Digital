import { CatalogItem } from "./catalog-item";

// uma página de resultados da pesquisa no catálogo
export interface CatalogPage {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    items: CatalogItem[];
}
