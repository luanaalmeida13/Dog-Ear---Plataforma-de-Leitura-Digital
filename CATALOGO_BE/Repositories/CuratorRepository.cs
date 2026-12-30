using CATALOGO_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Repositories;

public class CuratorRepository
{
    private CatalogContext _context;
    public CuratorRepository(CatalogContext context)
    {
        _context = context;
    }

    public async Task<List<Curator>> GetAllCuratorsFromDataBase()
    {
        return await _context.Curators.OrderBy(c => c.Name).ToListAsync();
    }

    public async Task<Curator?> GetCuratorById(long id)
    {
        return await _context.Curators.FirstOrDefaultAsync(c => c.CuratorId == id);
    }

    public async Task<Curator?> GetCuratorByEmail(string email)
    {
        string normalized = email.ToLower();
        return await _context.Curators.FirstOrDefaultAsync(c => c.Email.ToLower() == normalized);
    }

    public async Task<Curator> AddCurator(Curator curator)
    {
        var newCurator = await _context.Curators.AddAsync(curator);
        await _context.SaveChangesAsync();
        return newCurator.Entity;
    }

    public async Task<long> GetNewCuratorId()
    {
        Curator? theAuxCurator = await _context.Curators.OrderByDescending(c => c.CuratorId).FirstOrDefaultAsync();
        if (theAuxCurator == null) return 1;
        else
            return theAuxCurator.CuratorId + 1;
    }
}
