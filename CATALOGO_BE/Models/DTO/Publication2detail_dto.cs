namespace CATALOGO_BE.Models.DTO;

public class Publication2detail_dto
{
    public long PublicationId { get; set; }
    public required string Title { get; set; }
    public required string Publisher { get; set; }
    public required List<string> Authors { get; set; }
    public List<long> AuthorIds { get; set; } = [];     // US050: ids para a editora corrigir e ressubmeter (US012 exige ids)
    public required string PublicationType { get; set; }
    public long PublicationTypeId { get; set; }         // US050
    public required List<string> Genres { get; set; }
    public List<long> GenreIds { get; set; } = [];      // US050
    public required string Language { get; set; }
    public DateOnly EditionDate { get; set; }
    public required string Synopsis { get; set; }
    public required string Cover { get; set; }
    public required string File { get; set; }
    public required string FileFormat { get; set; }
    public int Extension { get; set; }
    public required string ExtensionUnit { get; set; }
    public string? Isbn { get; set; }
    public string? Issn { get; set; }
    public int? IssueNumber { get; set; }
    public required string Status { get; set; }
    public DateTime SubmissionDate { get; set; }
    public string? RejectionReason { get; set; }        // US016: motivo de rejeição, só quando Status = Rejected
    public DateTime? ApprovalDate { get; set; }         // US016: data da aprovação
    public string? ApprovedBy { get; set; }             // US016: curador que aprovou
}