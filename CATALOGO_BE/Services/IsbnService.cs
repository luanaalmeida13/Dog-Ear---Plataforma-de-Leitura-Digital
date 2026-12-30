using System.Text.Json;
using System.Text.RegularExpressions;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Services;

public class IsbnService
{
    private OpenLibraryRepository _repo;
    public IsbnService(HttpClient httpClient)
    {
        _repo = new OpenLibraryRepository(httpClient);
    }

    // US009 - obter os metadados de uma publicação a partir do ISBN
    public async Task<IsbnMetadata_dto> GetMetadataByIsbn(string isbn)
    {
        string normalizedIsbn = IsbnValidator.Normalize(isbn);

        if (!IsbnValidator.IsValid(normalizedIsbn))
        {
            throw new BadRequestException("O ISBN é inválido (deve ser um ISBN-10 ou ISBN-13 com um dígito de controlo válido).");
        }

        IsbnMetadata? metadata;
        try
        {
            metadata = await _repo.GetMetadataByIsbn(normalizedIsbn);
        }
        catch (HttpRequestException e)
        {
            // não foi possível contactar a Open Library (sem rede, DNS, ...)
            throw new ServiceUnavailableException("A Open Library está indisponível.", e);
        }
        catch (TaskCanceledException e)
        {
            // a Open Library demorou mais do que o timeout configurado
            throw new ServiceUnavailableException("A Open Library não respondeu a tempo.", e);
        }
        catch (JsonException e)
        {
            // a resposta não era JSON válido
            throw new BadGatewayException("Resposta inválida da Open Library.", e);
        }

        if (metadata == null)
        {
            throw new NotFoundException("ISBN não encontrado na Open Library.");
        }

        return IsbnMetadataDetail(metadata);
    }

    private static int? ExtractYear(string? publishDate)
    {
        // a Open Library devolve a data em texto livre ("1988", "October 1, 1988", "1988-10-01"...)
        if (publishDate == null) return null;

        Match match = Regex.Match(publishDate, @"\d{4}");
        return match.Success ? int.Parse(match.Value) : null;
    }

    private IsbnMetadata_dto IsbnMetadataDetail(IsbnMetadata m)
    {
        return new IsbnMetadata_dto
        {
            Isbn = m.Isbn,
            Title = m.Title,
            Authors = m.Authors,
            PublishYear = ExtractYear(m.PublishDate),
            Cover = m.Cover
        };
    }
}