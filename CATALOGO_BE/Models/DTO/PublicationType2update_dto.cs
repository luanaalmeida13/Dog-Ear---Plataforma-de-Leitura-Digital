namespace CATALOGO_BE.Models.DTO;

// todos os campos são opcionais: só é alterado o que vier preenchido
public class PublicationType2update_dto
{
    public string? Designation { get; set; }
    public string? ExtensionUnit { get; set; }
    public bool? AllowsHighlights { get; set; }
    public List<string>? AcceptedFormats { get; set; }
}
