using CATALOGO_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Repositories;

public class PublicationTypeRepository
{
    private CatalogContext _context;
    public PublicationTypeRepository(CatalogContext context)
    {
        _context = context;
    }

    public async Task<List<PublicationType>> GetAllPublicationTypesFromDataBase()
    {
        return await _context.PublicationTypes.ToListAsync();
    }

    public async Task<PublicationType?> GetPublicationTypeById(long id)
    {
        return await _context.PublicationTypes.FirstOrDefaultAsync(t => t.PublicationTypeId == id);
    }

    public async Task<PublicationType?> GetPublicationTypeByDesignation(string designation)
    {
        // a designação é única sem distinguir maiúsculas de minúsculas ("Ebook" == "EBOOK")
        string normalized = designation.ToLower();
        return await _context.PublicationTypes.FirstOrDefaultAsync(t => t.Designation.ToLower() == normalized);
    }

    public async Task<PublicationType?> GetPublicationTypeByValue(string value)
    {
        if (long.TryParse(value, out long id))
            return await this.GetPublicationTypeById(id);
        else
            return await this.GetPublicationTypeByDesignation(value);
    }

    public async Task<PublicationType> AddPublicationType(PublicationType publicationType)
    {
        var newPublicationType = await _context.PublicationTypes.AddAsync(publicationType);

        await _context.SaveChangesAsync();
        return newPublicationType.Entity;
    }

    public async Task<PublicationType> UpdatePublicationType(PublicationType publicationType)
    {
        _context.Entry(publicationType).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return publicationType;
    }

    public async Task<long> GetNewPublicationTypeId()
    {
        PublicationType? theAuxType = await _context.PublicationTypes.OrderByDescending(t => t.PublicationTypeId).FirstOrDefaultAsync();

        if (theAuxType == null) return 1;
        else
            return theAuxType.PublicationTypeId + 1;
    }
}
