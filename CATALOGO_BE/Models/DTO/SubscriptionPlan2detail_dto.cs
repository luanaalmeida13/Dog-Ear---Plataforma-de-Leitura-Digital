namespace CATALOGO_BE.Models.DTO;

public class SubscriptionPlan2detail_dto
{
    public long SubscriptionPlanId { get; set; }
    public required string Code { get; set; }
    public required string Designation { get; set; }
    public decimal Price { get; set; }
    public required string Duration { get; set; }
    public int? MaxPublications { get; set; }
    public bool IsUnlimited { get; set; }
    public required List<PublicationType2listing_dto> PublicationTypes { get; set; }
    public bool IsActive { get; set; }
}
