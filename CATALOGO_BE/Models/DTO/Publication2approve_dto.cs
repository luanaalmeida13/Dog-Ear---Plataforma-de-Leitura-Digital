namespace CATALOGO_BE.Models.DTO;

// US016 - aprovação pelo curador (serve para publicações e para pedidos de alteração)
public class Publication2approve_dto
{
    public long? CuratorId { get; set; }       // curador (registado em api/Curators) que efetua a aprovação
}
