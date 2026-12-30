namespace CATALOGO_BE.Models;

// metadados obtidos da Open Library; não são guardados na base de dados
public class IsbnMetadata
{
    public required string Isbn { get; set; }
    public string? Title { get; set; }
    public List<string> Authors { get; set; } = new();
    public string? PublishDate { get; set; }    // texto livre da Open Library, ex.: "October 1, 1988"
    public string? Cover { get; set; }          // url da imagem da capa
}