using System.Text.Json;
using CATALOGO_BE.Models;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Repositories;

public class OpenLibraryRepository
{
    private HttpClient _httpClient;
    public OpenLibraryRepository(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<IsbnMetadata?> GetMetadataByIsbn(string isbn)
    {
        HttpResponseMessage response = await _httpClient.GetAsync($"api/books?bibkeys=ISBN:{isbn}&format=json&jscmd=data");

        if (!response.IsSuccessStatusCode)
        {
            throw new BadGatewayException("A Open Library devolveu um erro (" + (int)response.StatusCode + ").");
        }

        using JsonDocument document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());

        // se o ISBN não existir, a Open Library devolve {} (sem a chave "ISBN:...")
        if (!document.RootElement.TryGetProperty("ISBN:" + isbn, out JsonElement book))
        {
            return null;
        }

        return new IsbnMetadata
        {
            Isbn = isbn,
            Title = GetString(book, "title"),
            Authors = GetAuthors(book),
            PublishDate = GetString(book, "publish_date"),
            Cover = book.TryGetProperty("cover", out JsonElement cover) ? GetString(cover, "large") : null
        };
    }

    private static string? GetString(JsonElement element, string property)
    {
        if (element.TryGetProperty(property, out JsonElement value) && value.ValueKind == JsonValueKind.String)
            return value.GetString();
        else
            return null;
    }

    private static List<string> GetAuthors(JsonElement book)
    {
        List<string> authors = new List<string>();

        if (book.TryGetProperty("authors", out JsonElement authorsArray) && authorsArray.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement author in authorsArray.EnumerateArray())
            {
                string? name = GetString(author, "name");
                if (!string.IsNullOrWhiteSpace(name)) authors.Add(name);
            }
        }

        return authors;
    }
}