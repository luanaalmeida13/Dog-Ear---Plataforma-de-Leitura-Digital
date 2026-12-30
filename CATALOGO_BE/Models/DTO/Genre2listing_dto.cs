namespace CATALOGO_BE.Models.DTO;

public class Genre2listing_dto
{
    public long GenreId { get; set; }
    public required string Designation { get; set; }
    public bool IsActive { get; set; }
}
