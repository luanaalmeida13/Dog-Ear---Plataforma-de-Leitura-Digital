namespace CATALOGO_BE.Models.DTO;

public class PendingTasksDto
{
    public List<PendingPublicationDto> NewSubmissions { get; set; } = new();
    public List<PendingChangeRequestDto> ChangeRequests { get; set; } = new();
}

public class PendingPublicationDto
{
    public long PublicationId { get; set; }
    public string Title { get; set; } = null!;
    public DateTime SubmissionDate { get; set; }
    public string Isbn { get; set; } = null!;
    public string PublisherName { get; set; } = null!;
}

public class PendingChangeRequestDto
{
    public int RequestId { get; set; }
    public long PublicationId { get; set; }
    public string OriginalTitle { get; set; } = null!;
    public string ProposedTitle { get; set; } = null!;
    public string ProposedSynopsis { get; set; } = null!;   // US052 - sinopse proposta, para o lado a lado com a atual
    public DateTime RequestDate { get; set; }
}