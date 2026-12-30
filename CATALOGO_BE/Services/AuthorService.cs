using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Services;

public class AuthorService
{
    private AuthorRepository _repo;
    public AuthorService(CatalogContext context)
    {
        _repo = new AuthorRepository(context);
    }

    public async Task<List<Author2listing_dto>> GetAuthors()
    {
        List<Author> allAuthors = await _repo.GetAllAuthorsFromDataBase();

        return allAuthors.Select(a => AuthorListItem(a)).ToList();
    }

    public async Task<Author2detail_dto> GetAuthorById(long id)
    {
        Author author = await _repo.GetAuthorById(id) ?? throw new NotFoundException("O autor indicado não existe.");

        return AuthorDetail(author);
    }

    // US008 - pesquisar autores pelo nome
    public async Task<List<Author2listing_dto>> SearchAuthorsByName(string name)
    {
        string normalizedName = NormalizeName(name);

        List<Author> authors = await _repo.SearchAuthorsByName(normalizedName);

        return authors.Select(a => AuthorListItem(a)).ToList();
    }

    // US008 - registar autor, sem permitir duplicados
    public async Task<Author2detail_dto> CreateNewAuthor(Author2create_dto info)
    {
        string name = NormalizeName(info.Name);

        if (await _repo.GetAuthorByName(name) != null)
        {
            throw new ConflictException("Já existe um autor com este nome.");
        }

        Author newAuthor = new Author
        {
            AuthorId = await _repo.GetNewAuthorId(),
            Name = name
        };

        try
        {
            return AuthorDetail(await _repo.AddAuthor(newAuthor));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }

    private static string NormalizeName(string? name)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new BadRequestException("O nome do autor é obrigatório.");
        }

        // tira os espaços no início e no fim e junta espaços repetidos: "  José   Saramago " -> "José Saramago"
        return string.Join(' ', name.Split(' ', StringSplitOptions.RemoveEmptyEntries));
    }

    private Author2listing_dto AuthorListItem(Author a)
    {
        return new Author2listing_dto
        {
            AuthorId = a.AuthorId,
            Name = a.Name
        };
    }

    private Author2detail_dto AuthorDetail(Author a)
    {
        return new Author2detail_dto
        {
            AuthorId = a.AuthorId,
            Name = a.Name
        };
    }
}