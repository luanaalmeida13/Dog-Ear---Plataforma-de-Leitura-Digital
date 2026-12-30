namespace CATALOGO_BE.Models;

// curador: valida as publicações submetidas pelas editoras e as alterações às mesmas (US016)
public class Curator
{
    public long CuratorId { get; set; }
    public required string Name { get; set; }
    public required string Email { get; set; }      // único
}
