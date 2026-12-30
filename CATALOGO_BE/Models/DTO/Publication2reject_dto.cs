namespace CATALOGO_BE.Models.DTO;

// US016 - rejeição pelo curador (serve para publicações e para pedidos de alteração)
public class Publication2reject_dto
{
    public string? Reason { get; set; }         // motivo de rejeição (obrigatório)
}
