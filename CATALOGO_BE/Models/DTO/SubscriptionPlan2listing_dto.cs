namespace CATALOGO_BE.Models.DTO;

public class SubscriptionPlan2listing_dto
{
    public long SubscriptionPlanId { get; set; }
    public required string Code { get; set; }
    public required string Designation { get; set; }
    public decimal Price { get; set; }
    public required string Duration { get; set; }
    public bool IsActive { get; set; }
}
