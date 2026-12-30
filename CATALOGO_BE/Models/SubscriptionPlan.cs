namespace CATALOGO_BE.Models;

public class SubscriptionPlan
{
    public long SubscriptionPlanId { get; set; }
    public required string Code { get; set; }                                   // aqui é o código interno do plano, não visível para o utilizador
    public required string Designation { get; set; }                            // aqui é o nome do plano, visível para o utilizador
    public decimal Price { get; set; }                                          // preço em euros
    public PlanDuration Duration { get; set; }                                  // mensal ou anual
    public int? MaxPublications { get; set; }                                   // máximo de publicações em simultâneo na biblioteca pessoal (null = ilimitado)
    public List<PublicationType> PublicationTypes { get; set; } = new();        // tipos de publicação incluídos (pelo menos um, todos ativos)
    public bool IsActive { get; set; } = true;                                  // um plano inativo não pode ser subscrito
}

public enum PlanDuration
{
    Monthly,
    Annual
}
