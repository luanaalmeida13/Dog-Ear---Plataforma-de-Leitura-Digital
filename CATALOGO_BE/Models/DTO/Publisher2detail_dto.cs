namespace CATALOGO_BE.Models.DTO;

public class Publisher2detail_dto
{
    public long PublisherId { get; set; }
    public required string Name { get; set; }
    public required string Nipc { get; set; }
    public required string Email { get; set; }
    public required string Address { get; set; }
}