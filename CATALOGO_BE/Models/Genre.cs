namespace CATALOGO_BE.Models;

public class Genre
{
    public long GenreId { get; set; }
    public required string Designation { get; set; }    // única: Aventura, Culinária, Romance, ...
    public bool IsActive { get; set; } = true;          // um género associado a publicações não pode ser eliminado, apenas inativado
}
