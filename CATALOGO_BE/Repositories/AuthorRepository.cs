using CATALOGO_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Repositories;

public class AuthorRepository
{
    private CatalogContext _context;
    public AuthorRepository(CatalogContext context)
    {
        _context = context;
    }

    public async Task<List<Author>> GetAllAuthorsFromDataBase()
    {
        return await _context.Authors.OrderBy(a => a.Name).ToListAsync();
    }

    public async Task<Author?> GetAuthorById(long id)
    {
        return await _context.Authors.FirstOrDefaultAsync(a => a.AuthorId == id);
    }

    public async Task<Author?> GetAuthorByName(string name)
    {
        // o nome é comparado sem distinguir maiúsculas de minúsculas ("Eça de Queirós" == "EÇA DE QUEIRÓS")
        string normalized = name.ToLower();
        return await _context.Authors.FirstOrDefaultAsync(a => a.Name.ToLower() == normalized);
    }

    public async Task<List<Author>> SearchAuthorsByName(string name)
    {
        string normalized = name.ToLower();
        return await _context.Authors
                             .Where(a => a.Name.ToLower().Contains(normalized))
                             .OrderBy(a => a.Name)
                             .ToListAsync();
    }

    public async Task<Author> AddAuthor(Author author)
    {
        var newAuthor = await _context.Authors.AddAsync(author);

        await _context.SaveChangesAsync();
        return newAuthor.Entity;
    }

    public async Task<long> GetNewAuthorId()
    {
        Author? theAuxAuthor = await _context.Authors.OrderByDescending(a => a.AuthorId).FirstOrDefaultAsync();

        if (theAuxAuthor == null) return 1;
        else
            return theAuxAuthor.AuthorId + 1;
    }

    public async Task<List<Author>> GetAuthorsByIds(List<long> ids)
    {
        return await _context.Authors
                             .Where(a => ids.Contains(a.AuthorId))
                             .ToListAsync();
    }
}