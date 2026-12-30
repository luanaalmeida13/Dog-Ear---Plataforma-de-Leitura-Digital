namespace CATALOGO_BE.Models.DTO;

// US017 - detalhe de uma publicação do catálogo (só dados públicos)
public class Catalog2detail_dto
{
    public long PublicationId { get; set; }
    public required string Title { get; set; }
    public required string Publisher { get; set; }
    public required List<string> Authors { get; set; }
    public required string PublicationType { get; set; }
    public required List<string> Genres { get; set; }
    public required string Language { get; set; }
    public DateOnly EditionDate { get; set; }
    public required string Synopsis { get; set; }
    public required string Cover { get; set; }
    public required string FileFormat { get; set; }
    public int Extension { get; set; }
    public required string ExtensionUnit { get; set; }
    public bool AllowsHighlights { get; set; }          // US047 (DOGEAR_FE) - o tipo de publicação admite destaques
    public string? Isbn { get; set; }
    public string? Issn { get; set; }
    public int? IssueNumber { get; set; }
    public double? AverageRating { get; set; }          // US037 - classificação média (null se a LEITURA_BE estiver indisponível)
    public int? TotalReviews { get; set; }              // US037 - nº de avaliações
    public bool? IncludedInPlan { get; set; }           // US037 - só para um leitor identificado (?readerId=...)
}
