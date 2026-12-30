using CATALOGO_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Repositories;

public class PublisherRepository
{
    private CatalogContext _context;
    public PublisherRepository(CatalogContext context)
    {
        _context = context;
    }

    public async Task<List<Publisher>> GetAllPublishersFromDataBase()
    {
        return await _context.Publishers.ToListAsync();
    }

    public async Task<Publisher?> GetPublisherById(long id)
    {
        return await _context.Publishers.FirstOrDefaultAsync(p => p.PublisherId == id);
    }

    public async Task<Publisher?> GetPublisherByNipc(string nipc)
    {
        return await _context.Publishers.FirstOrDefaultAsync(p => p.Nipc == nipc);
    }

    public async Task<Publisher?> GetPublisherByValue(string value)
    {
        // o NIPC tem sempre 9 dígitos; os ids são sequenciais (1, 2, 3, ...)
        if (value.Length == 9)
            return await this.GetPublisherByNipc(value);
        else if (long.TryParse(value, out long id))
            return await this.GetPublisherById(id);
        else
            return null;
    }

    public async Task<Publisher> AddPublisher(Publisher publisher)
    {
        var newPublisher = await _context.Publishers.AddAsync(publisher);

        await _context.SaveChangesAsync();
        return newPublisher.Entity;
    }

    public async Task<long> GetNewPublisherId()
    {
        Publisher? theAuxPublisher = await _context.Publishers.OrderByDescending(p => p.PublisherId).FirstOrDefaultAsync();

        if (theAuxPublisher == null) return 1;
        else
            return theAuxPublisher.PublisherId + 1;
    }
}