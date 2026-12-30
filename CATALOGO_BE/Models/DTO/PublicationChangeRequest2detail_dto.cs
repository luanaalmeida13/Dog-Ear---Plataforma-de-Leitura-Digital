namespace CATALOGO_BE.Models.DTO;

public class PublicationChangeRequest2detail_dto
{
    public int Id { get; set; }
    public long PublicationId { get; set; }
    public required string ProposedTitle { get; set; }
    public required string ProposedSynopsis { get; set; }
    public required string RequestStatus { get; set; }
    public DateTime RequestDate { get; set; }
    public string? RejectionReason { get; set; }
    public DateTime? ApprovalDate { get; set; }
    public string? ApprovedBy { get; set; }
}
