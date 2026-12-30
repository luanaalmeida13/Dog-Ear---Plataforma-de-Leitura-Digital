namespace CATALOGO_BE.Models;

public class Publication
{
    public long PublicationId { get; set; }                         // Primary Key, identificador único
    public required string Title { get; set; }
    public required string Synopsis { get; set; }
    public required string Language { get; set; }                   // código ISO 639-1: pt, en, fr, ...
    public DateOnly EditionDate { get; set; }                       // data de edição
    public required string Cover { get; set; }                      // url da imagem da capa
    public required string File { get; set; }                      // url/nome do ficheiro da publicação
    public required string FileFormat { get; set; }                 // EPUB, PDF, MP3, ... (extraído do ficheiro)
    public int Extension { get; set; }                              // nº de páginas ou de minutos, conforme o tipo
    public string? Isbn { get; set; }                               // opcional; único na plataforma
    public string? Issn { get; set; }                               // só nas periódicas
    public int? IssueNumber { get; set; }                           // número da periódica; ISSN + número é único
    public PublicationStatus Status { get; set; }                   // estado da publicação
    public DateTime SubmissionDate { get; set; }                    // data de submissão (ordenação na US015)
    
    public string? RejectionReason { get; set; }                    // motivo de rejeição; só preenchido no estado Rejected (US011/US016)
    public DateTime? ApprovalDate { get; set; }                     // data da aprovação pelo curador (US016)
    public Curator? ApprovedBy { get; set; }                       // curador que aprovou (US016)
    public required Publisher Publisher { get; set; }               // editora que submeteu
    public required PublicationType PublicationType { get; set; }   // tipo de publicação
    public List<Author> Authors { get; set; } = new();              // um ou mais autores
    public List<Genre> Genres { get; set; } = new();                // um ou mais géneros
}

public enum PublicationStatus
{
    Submitted,      // SUBMETIDA: aguarda validação pelo Curador
    Published,      // PUBLICADA: visível no catálogo
    Rejected,       // REJEITADA: com indicação do motivo
    Withdrawn       // RETIRADA: deixa de estar disponível no catálogo
}