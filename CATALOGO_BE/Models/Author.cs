namespace CATALOGO_BE.Models;

public class Author
{
    public long AuthorId { get; set; }
    public required string Name { get; set; }    // nome do autor; não pode haver dois autores com o mesmo nome
}