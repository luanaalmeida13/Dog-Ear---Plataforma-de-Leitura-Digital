using CATALOGO_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Repositories;

public class GenreRepository
{
    private CatalogContext _context;
    public GenreRepository(CatalogContext context)
    {
        _context = context;
    }

    public async Task<List<Genre>> GetAllGenresFromDataBase()
    {
        return await _context.Genres.ToListAsync();
    }

    public async Task<Genre?> GetGenreById(long id)
    {
        return await _context.Genres.FirstOrDefaultAsync(g => g.GenreId == id);
    }

    public async Task<List<Genre>> GetGenresByIds(List<long> ids)
    {
        return await _context.Genres
                             .Where(g => ids.Contains(g.GenreId))
                             .ToListAsync();
    }

    public async Task<Genre?> GetGenreByDesignation(string designation)
    {
        // a designação é única sem distinguir maiúsculas de minúsculas ("Romance" == "ROMANCE")
        string normalized = designation.ToLower();
        return await _context.Genres.FirstOrDefaultAsync(g => g.Designation.ToLower() == normalized);
    }

    public async Task<Genre?> GetGenreByValue(string value)
    {
        if (long.TryParse(value, out long id))
            return await this.GetGenreById(id);
        else
            return await this.GetGenreByDesignation(value);
    }

    public async Task<bool> GenreHasPublications(Genre genre)
    {
        // US003/US010 - um género associado a alguma publicação não pode ser eliminado, apenas inativado
        return await _context.Publications.AnyAsync(p => p.Genres.Any(g => g.GenreId == genre.GenreId));
    }

    public async Task<Genre> UpdateGenre(Genre genre)
    {
        _context.Entry(genre).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return genre;
    }

    public async Task<Genre> AddGenre(Genre genre)
    {
        var newGenre = await _context.Genres.AddAsync(genre);

        await _context.SaveChangesAsync();
        return newGenre.Entity;
    }

    public async Task<bool> RemoveGenre(Genre genre)
    {
        _context.Genres.Remove(genre);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<long> GetNewGenreId()
    {
        Genre? theAuxGenre = await _context.Genres.OrderByDescending(g => g.GenreId).FirstOrDefaultAsync();

        if (theAuxGenre == null) return 1;
        else
            return theAuxGenre.GenreId + 1;
    }
}
