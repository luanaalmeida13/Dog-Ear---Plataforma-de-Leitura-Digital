namespace CATALOGO_BE.Models.DTO;

// US017 - o que o catálogo apresenta para cada publicação
public class Catalog2listing_dto
{
    public long PublicationId { get; set; }
    public required string Cover { get; set; }
    public required string Title { get; set; }
    public required List<string> Authors { get; set; }
    public required string PublicationType { get; set; }
    public double? AverageRating { get; set; }          // US037 - classificação média (null se a LEITURA_BE estiver indisponível)
    public int? TotalReviews { get; set; }              // US037 - nº de avaliações
    public bool? IncludedInPlan { get; set; }           // US037 - só para um leitor identificado (?readerId=...)
}
