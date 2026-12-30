using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Services;

public class GenreService
{
    private GenreRepository _repo;
    public GenreService(CatalogContext context)
    {
        _repo = new GenreRepository(context);
    }

    public async Task<List<Genre2listing_dto>> GetGenres()
    {
        List<Genre> allGenres = await _repo.GetAllGenresFromDataBase();

        return allGenres.Select(g => GenreListItem(g)).ToList();
    }

    public async Task<Genre2detail_dto> GetGenreByValue(string value)
    {
        Genre genre = await _repo.GetGenreByValue(value) ?? throw new NotFoundException("O género indicado não existe.");

        return GenreDetail(genre);
    }

    // US003 - registar
    public async Task<Genre2detail_dto> CreateNewGenre(Genre2create_dto info)
    {
        string designation = ValidateDesignation(info.Designation);

        // verifica antes de gravar, para devolver 409 com uma mensagem clara em vez de um erro da base de dados
        if (await _repo.GetGenreByDesignation(designation) != null)
        {
            throw new ConflictException("Já existe um género com esta designação.");
        }

        Genre newGenre = new Genre
        {
            GenreId = await _repo.GetNewGenreId(),
            Designation = designation,
            IsActive = true
        };

        try
        {
            return GenreDetail(await _repo.AddGenre(newGenre));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }

    // US003 - alterar
    public async Task<Genre2detail_dto> UpdateGenre(string value, Genre2update_dto info)
    {
        Genre theExistingGenre = await _repo.GetGenreByValue(value) ?? throw new NotFoundException("O género indicado não existe.");

        string designation = ValidateDesignation(info.Designation);

        Genre? sameDesignation = await _repo.GetGenreByDesignation(designation);
        if (sameDesignation != null && sameDesignation.GenreId != theExistingGenre.GenreId)
        {
            throw new ConflictException("Já existe um género com esta designação.");
        }

        theExistingGenre.Designation = designation;

        try
        {
            return GenreDetail(await _repo.UpdateGenre(theExistingGenre));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }

    // US003 - inativar (ou voltar a ativar)
    public async Task<Genre2detail_dto> UpdateGenreStatus(string value, bool isActive)
    {
        Genre theExistingGenre = await _repo.GetGenreByValue(value) ?? throw new NotFoundException("O género indicado não existe.");

        theExistingGenre.IsActive = isActive;

        return GenreDetail(await _repo.UpdateGenre(theExistingGenre));
    }

    // US003 - eliminar: só é possível se o género não estiver associado a nenhuma publicação
    public async Task<bool> DeleteGenre(string value)
    {
        Genre genre = await _repo.GetGenreByValue(value) ?? throw new NotFoundException("O género indicado não existe.");

        if (await _repo.GenreHasPublications(genre))
        {
            throw new ConflictException("O género está associado a publicações e só pode ser inativado.");
        }

        await _repo.RemoveGenre(genre);

        return true;
    }

    private static string ValidateDesignation(string? designation)
    {
        if (string.IsNullOrWhiteSpace(designation))
        {
            throw new BadRequestException("A designação é obrigatória.");
        }
        return designation.Trim();
    }

    private Genre2listing_dto GenreListItem(Genre g)
    {
        return new Genre2listing_dto
        {
            GenreId = g.GenreId,
            Designation = g.Designation,
            IsActive = g.IsActive
        };
    }

    private Genre2detail_dto GenreDetail(Genre g)
    {
        return new Genre2detail_dto
        {
            GenreId = g.GenreId,
            Designation = g.Designation,
            IsActive = g.IsActive
        };
    }
}
