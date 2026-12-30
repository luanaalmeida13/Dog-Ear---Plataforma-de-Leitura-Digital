namespace CATALOGO_BE.Models;

public class PublicationChangeRequest
{
    public int Id {get; set;}
    public long PublicationId { get; set; }
     public Publication Publication { get; set; }
     public string ProposedTitle { get; set; }
    public string ProposedSynopsis { get; set; }
    public string RequestStatus { get; set; }
    public DateTime RequestDate { get; set; }
    public string? RejectionReason { get; set; }    // motivo de rejeição; só preenchido no estado REJEITADO (US016)
    public DateTime? ApprovalDate { get; set; }     // data da aprovação pelo curador (US016)
    public Curator? ApprovedBy { get; set; }       // curador que aprovou (US016)
}