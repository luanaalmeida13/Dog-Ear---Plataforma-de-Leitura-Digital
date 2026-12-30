namespace CATALOGO_BE.Models.DTO;

public class IsbnMetadata_dto
{
    public required string Isbn { get; set; }
    public string? Title { get; set; }
    public List<string> Authors { get; set; } = new();
    public int? PublishYear { get; set; }
    public string? Cover { get; set; }
}