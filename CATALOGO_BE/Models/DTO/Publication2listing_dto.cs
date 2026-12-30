namespace CATALOGO_BE.Models.DTO;

public class Publication2listing_dto
{
    public long PublicationId { get; set; }
    public required string Title { get; set; }
    public required string Status { get; set; }
    public DateTime SubmissionDate { get; set; }        // US011: permite à editora ver a ordem de submissão
    public string? RejectionReason { get; set; }        // US011: motivo de rejeição, só quando Status = Rejected
}