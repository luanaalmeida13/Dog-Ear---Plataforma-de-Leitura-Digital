using CATALOGO_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Repositories;

public class PublicationRepository : IPublicationsRepository
{
    private CatalogContext _context;
    public PublicationRepository(CatalogContext context)
    {
        _context = context;
    }

    public async Task<List<Publication>> GetAllPublicationsFromDataBase()
    {
        return await _context.Publications.ToListAsync();
    }

    public async Task<Publication?> GetPublicationById(long id)
    {
        // carrega também as entidades relacionadas, necessárias para construir o detalhe
        return await _context.Publications
                             .Include(p => p.Publisher)
                             .Include(p => p.PublicationType)
                             .Include(p => p.Authors)
                             .Include(p => p.Genres)
                             .Include(p => p.ApprovedBy)
                             .FirstOrDefaultAsync(p => p.PublicationId == id);
    }

    public async Task<Publication?> GetPublicationByIsbn(string isbn)
    {
        return await _context.Publications.FirstOrDefaultAsync(p => p.Isbn == isbn);
    }

    public async Task<Publication?> GetPublicationByIssnAndNumber(string issn, int issueNumber)
    {
        return await _context.Publications.FirstOrDefaultAsync(p => p.Issn == issn && p.IssueNumber == issueNumber);
    }

        // US011 - publicações de uma editora, da submissão mais recente para a mais antiga
    public async Task<List<Publication>> GetPublicationsByPublisher(long publisherId)
    {
        return await _context.Publications
                             .Where(p => p.Publisher.PublisherId == publisherId)
                             .OrderByDescending(p => p.SubmissionDate)
                             .ToListAsync();
    }

    // US011 - publicações de uma editora num determinado estado
    public async Task<List<Publication>> GetPublicationsByPublisherAndStatus(long publisherId, PublicationStatus status)
    {
        return await _context.Publications
                             .Where(p => p.Publisher.PublisherId == publisherId && p.Status == status)
                             .OrderByDescending(p => p.SubmissionDate)
                             .ToListAsync();
    }

    public async Task<Publication> AddPublication(Publication publication)
    {
        var newPublication = await _context.Publications.AddAsync(publication);

        await _context.SaveChangesAsync();
        return newPublication.Entity;
    }

    public async Task<long> GetNewPublicationId()
    {
        Publication? theAuxPublication = await _context.Publications.OrderByDescending(p => p.PublicationId).FirstOrDefaultAsync();

        if (theAuxPublication == null) return 1;
        else
            return theAuxPublication.PublicationId + 1;
    }

    // US013 - pedido de alteração dos metadados de uma publicação PUBLICADA
    public async Task<PublicationChangeRequest> AddChangeRequest(PublicationChangeRequest request)
    {
        var newRequest = await _context.PublicationChangeRequests.AddAsync(request);

        await _context.SaveChangesAsync();
        return newRequest.Entity;
    }

    // US013 - a publicação já tem um pedido de alteração pendente?
    public async Task<bool> HasPendingChangeRequest(long publicationId)
    {
        return await _context.PublicationChangeRequests
                             .AnyAsync(r => r.PublicationId == publicationId && r.RequestStatus == "PENDENTE");
    }

    // US016 - gravar a decisão do curador sobre uma publicação
    public async Task<Publication> UpdatePublication(Publication publication)
    {
        _context.Entry(publication).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return publication;
    }

    // US016 - pedido de alteração, com a publicação a que diz respeito
    public async Task<PublicationChangeRequest?> GetChangeRequestById(int id)
    {
        return await _context.PublicationChangeRequests
                             .Include(r => r.Publication)
                             .FirstOrDefaultAsync(r => r.Id == id);
    }

    // US016 - gravar a decisão do curador sobre um pedido de alteração
    public async Task<PublicationChangeRequest> UpdateChangeRequest(PublicationChangeRequest request)
    {
        _context.Entry(request).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return request;
    }

    // US017 - nº de publicações do catálogo que cumprem os filtros
    public async Task<int> CountCatalog(string? title, string? author, string? genre, string? publicationType, string? language)
    {
        return await FilterCatalog(title, author, genre, publicationType, language).CountAsync();
    }

    // US017 - uma página de publicações do catálogo que cumprem os filtros, ordenadas por título
    public async Task<List<Publication>> SearchCatalog(string? title, string? author, string? genre, string? publicationType, string? language, int page, int pageSize)
    {
        return await FilterCatalog(title, author, genre, publicationType, language)
                             .Include(p => p.PublicationType)
                             .Include(p => p.Authors)
                             .OrderBy(p => p.Title)
                             .ThenBy(p => p.PublicationId)
                             .Skip((page - 1) * pageSize)
                             .Take(pageSize)
                             .ToListAsync();
    }

    // US017 - o catálogo são as publicações PUBLICADAS; os filtros (já em minúsculas) são opcionais e acumulam-se
    private IQueryable<Publication> FilterCatalog(string? title, string? author, string? genre, string? publicationType, string? language)
    {
        IQueryable<Publication> query = _context.Publications.Where(p => p.Status == PublicationStatus.Published);

        if (title != null) query = query.Where(p => p.Title.ToLower().Contains(title));
        if (author != null) query = query.Where(p => p.Authors.Any(a => a.Name.ToLower().Contains(author)));
        if (genre != null) query = query.Where(p => p.Genres.Any(g => g.Designation.ToLower() == genre));
        if (publicationType != null) query = query.Where(p => p.PublicationType.Designation.ToLower() == publicationType);
        if (language != null) query = query.Where(p => p.Language.ToLower() == language);

        return query;
    }
    public async Task<Publication?> GetByIdAsync(int id)
        {
            return await _context.Publications.FindAsync((long)id); //mema cena que fiz no service so para o retirar funcionar
        }
        public async Task UpdateAsync(Publication publication)
        {
            _context.Publications.Update(publication);
            await _context.SaveChangesAsync();
        }
        public async Task<List<Publication>> GetPendingSubmissions()
        {
            return await _context.Publications
                         .Include(p => p.Publisher)
                         .Where(p => p.Status == PublicationStatus.Submitted)
                         .OrderBy(p => p.SubmissionDate)
                         .ToListAsync();
        }


        public async Task<List<PublicationChangeRequest>> GetPendingChangeRequests()
        {
            return await _context.PublicationChangeRequests
                         .Include(r => r.Publication)
                         .Where(r => r.RequestStatus == "PENDENTE")
                         .OrderBy(r => r.RequestDate)
                         .ToListAsync();
        }
        
}