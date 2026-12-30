using System.Text.Json;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Repositories;

// US036 - acesso à web API da LEITURA_BE (bibliotecas pessoais dos leitores)
public class LeituraRepository
{
    private HttpClient _httpClient;
    public LeituraRepository(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    // GET api/publications/{id}/readers -> { publicationId, readers }
    public async Task<int> CountReadersWithPublication(long publicationId)
    {
        HttpResponseMessage response = await _httpClient.GetAsync($"api/publications/{publicationId}/readers");

        if (!response.IsSuccessStatusCode)
        {
            throw new BadGatewayException("A LEITURA_BE devolveu um erro (" + (int)response.StatusCode + ").");
        }

        using JsonDocument document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        return document.RootElement.GetProperty("readers").GetInt32();
    }

    // US037 - GET api/publications/ratings?ids=1,2,3 -> [{ publicationId, averageRating, totalReviews }]
    public async Task<Dictionary<long, PublicationRating>> GetRatings(List<long> publicationIds)
    {
        HttpResponseMessage response = await _httpClient.GetAsync($"api/publications/ratings?ids={string.Join(",", publicationIds)}");

        if (!response.IsSuccessStatusCode)
        {
            throw new BadGatewayException("A LEITURA_BE devolveu um erro (" + (int)response.StatusCode + ").");
        }

        using JsonDocument document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());

        Dictionary<long, PublicationRating> ratings = new Dictionary<long, PublicationRating>();
        foreach (JsonElement rating in document.RootElement.EnumerateArray())
        {
            ratings[rating.GetProperty("publicationId").GetInt64()] = new PublicationRating
            {
                AverageRating = rating.GetProperty("averageRating").GetDouble(),
                TotalReviews = rating.GetProperty("totalReviews").GetInt32()
            };
        }
        return ratings;
    }

    // US037 - GET api/readers/{id}/subscriptions/active -> { planId, ... }; 204 se o leitor não tiver subscrição ativa
    public async Task<long?> GetActivePlanId(string readerId)
    {
        HttpResponseMessage response = await _httpClient.GetAsync($"api/readers/{Uri.EscapeDataString(readerId)}/subscriptions/active");

        if (response.StatusCode == System.Net.HttpStatusCode.NotFound)
        {
            throw new NotFoundException("O leitor indicado não existe.");
        }
        if (response.StatusCode == System.Net.HttpStatusCode.NoContent)
        {
            return null;
        }
        if (!response.IsSuccessStatusCode)
        {
            throw new BadGatewayException("A LEITURA_BE devolveu um erro (" + (int)response.StatusCode + ").");
        }

        using JsonDocument document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        return document.RootElement.GetProperty("planId").GetInt64();
    }
}

// US037 - classificação média de uma publicação (calculada na LEITURA_BE a partir das avaliações dos leitores)
public class PublicationRating
{
    public double AverageRating { get; set; }
    public int TotalReviews { get; set; }
}
