namespace CATALOGO_BE.Models.DTO;

public class SubscriptionPlan2create_dto
{
    public required string Code { get; set; }
    public required string Designation { get; set; }
    public decimal Price { get; set; }
    public required string Duration { get; set; }
    public int? MaxPublications { get; set; }                   // se nao indicar quer dizer que é ilimitado
    public required List<long> PublicationTypeIds { get; set; }
}
