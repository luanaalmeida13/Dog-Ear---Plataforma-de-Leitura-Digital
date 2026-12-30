namespace CATALOGO_BE.Models.DTO;

public class Publication2create_dto
{
    public long PublisherId { get; set; }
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