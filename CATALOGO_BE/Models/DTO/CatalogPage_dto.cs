namespace CATALOGO_BE.Models.DTO;

// US017 - uma página de resultados da pesquisa no catálogo
public class CatalogPage_dto
{
    public int Page { get; set; }                               // página devolvida (começa em 1)
    public int PageSize { get; set; }                           // nº de resultados por página
    public int TotalItems { get; set; }                         // total de publicações que cumprem os filtros
    public int TotalPages { get; set; }
    public required List<Catalog2listing_dto> Items { get; set; }
}
