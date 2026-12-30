namespace CATALOGO_BE.Models.DTO;

// US012 - corrigir e voltar a submeter uma publicação REJEITADA
public class Publication2update_dto
{
    public long PublisherId { get; set; }               // editora que faz o pedido; tem de ser a dona da publicação
    public required string Title { get; set; }
    public required List<long> AuthorIds { get; set; }
    public long PublicationTypeId { get; set; }
    public required List<long> GenreIds { get; set; }
    public required string Language { get; set; }
    public DateOnly EditionDate { get; set; }
    public required string Synopsis { get; set; }
    public required string Cover { get; set; }
    public required string File { get; set; }
    public int Extension { get; set; }
    public string? Isbn { get; set; }
    public string? Issn { get; set; }
    public int? IssueNumber { get; set; }
}