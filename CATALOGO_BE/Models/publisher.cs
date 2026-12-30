namespace CATALOGO_BE.Models;

public class Publisher
{
    public long PublisherId { get; set; }
    public required string Name { get; set; }    // required: o campo tem de vir preenchido
    public required string Nipc { get; set; }
    public required string Email { get; set; }
    public required string Address { get; set; }
}