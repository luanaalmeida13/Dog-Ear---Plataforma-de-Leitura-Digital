namespace CATALOGO_BE.Models.DTO;

// condições de um plano ativo, tal como as vê um utilizador não autenticado (sem o código interno)
public class SubscriptionPlan2public_dto
{
    public long SubscriptionPlanId { get; set; }
    public required string Designation { get; set; }
    public decimal Price { get; set; }
    public required string Duration { get; set; }
    public int? MaxPublications { get; set; }
    public bool IsUnlimited { get; set; }
    public required List<string> PublicationTypes { get; set; }
}
