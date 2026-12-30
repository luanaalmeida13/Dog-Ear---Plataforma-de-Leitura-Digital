namespace CATALOGO_BE.Models.DTO;

public class PublicationType2create_dto
{
    public required string Designation { get; set; }
    public required string ExtensionUnit { get; set; }
    public bool AllowsHighlights { get; set; }
    public required List<string> AcceptedFormats { get; set; }
}
