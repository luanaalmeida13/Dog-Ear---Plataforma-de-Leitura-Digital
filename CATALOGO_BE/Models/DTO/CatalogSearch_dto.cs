namespace CATALOGO_BE.Models.DTO;

// US017 - filtros da pesquisa no catálogo (query string); todos opcionais e combinados entre si
public class CatalogSearch_dto
{
    public string? Title { get; set; }              // parte do título
    public string? Author { get; set; }             // parte do nome de um autor
    public string? Genre { get; set; }              // designação do género
    public string? PublicationType { get; set; }    // designação do tipo de publicação
    public string? Language { get; set; }           // código ISO 639-1: pt, en, fr, ...
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 10;
    public string? ReaderId { get; set; }           // US037 - leitor identificado (id da LEITURA_BE), opcional
}
