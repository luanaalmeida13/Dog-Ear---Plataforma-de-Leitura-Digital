namespace CATALOGO_BE.Models.DTO;

public class PublicationType2listing_dto
{
    public long PublicationTypeId { get; set; }
    public required string Designation { get; set; }
    public bool IsActive { get; set; }
}
