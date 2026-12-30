namespace CATALOGO_BE.Models.DTO;

// todos os campos são opcionais, portanto só é alterado o que vier preenchido
public class SubscriptionPlan2update_dto
{
    public string? Code { get; set; }
    public string? Designation { get; set; }
    public decimal? Price { get; set; }
    public string? Duration { get; set; }
    public int? MaxPublications { get; set; }
    public bool? IsUnlimited { get; set; }                      // true para passar o plano a ilimitado
    public List<long>? PublicationTypeIds { get; set; }
}
