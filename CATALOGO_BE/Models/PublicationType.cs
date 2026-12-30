namespace CATALOGO_BE.Models;

public class PublicationType
{
    public long PublicationTypeId { get; set; }
    public required string Designation { get; set; }                    // única: Ebook, Audiolivro, Revista, ...
    public ExtensionUnit ExtensionUnit { get; set; }                    // a extensão mede-se em páginas ou minutos
    public bool AllowsHighlights { get; set; }                          // os audiolivros não admitem destaques
    public List<string> AcceptedFormats { get; set; } = new();          // EPUB, PDF, MP3, ...
    public bool IsActive { get; set; } = true;                          // um tipo inativo não pode ser usado em novas submissões
}

public enum ExtensionUnit
{
    Page,
    Minute
}
