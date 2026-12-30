using System.Text.Json;
using System.Text.RegularExpressions;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Services;

public class CatalogService
{
    private const int MaxPageSize = 50;

    private PublicationRepository _repo;
    private SubscriptionPlanRepository _planRepo;                // US037
    private LeituraRepository _leituraRepo;                      // US037
    public CatalogService(CatalogContext context, HttpClient leituraClient)
    {
        _repo = new PublicationRepository(context);
        _planRepo = new SubscriptionPlanRepository(context);
        _leituraRepo = new LeituraRepository(leituraClient);
    }

    // US017 - pesquisar o catálogo (só publicações PUBLICADAS), com resultados paginados
    public async Task<CatalogPage_dto> SearchCatalog(CatalogSearch_dto filters)
    {
        if (filters.Page < 1)
        {
            throw new BadRequestException("A página deve ser igual ou superior a 1.");
        }

        if (filters.PageSize < 1 || filters.PageSize > MaxPageSize)
        {
            throw new BadRequestException($"O tamanho da página deve estar entre 1 e {MaxPageSize}.");
        }

        string? title = Normalize(filters.Title);
        string? author = Normalize(filters.Author);
        string? genre = Normalize(filters.Genre);
        string? publicationType = Normalize(filters.PublicationType);
        string? language = Normalize(filters.Language);

        int totalItems = await _repo.CountCatalog(title, author, genre, publicationType, language);
        List<Publication> publications = await _repo.SearchCatalog(title, author, genre, publicationType, language, filters.Page, filters.PageSize);

        // US037 - classificação média e, para um leitor identificado, se cada publicação está incluída no plano
        HashSet<long>? planTypeIds = await GetPlanPublicationTypeIds(filters.ReaderId);
        Dictionary<long, PublicationRating>? ratings = await GetRatings(publications.Select(p => p.PublicationId).ToList());

        List<Catalog2listing_dto> items = new List<Catalog2listing_dto>();
        foreach (Publication p in publications)
        {
            Catalog2listing_dto item = CatalogListItem(p);
            PublicationRating? rating = GetRating(ratings, p.PublicationId);
            item.AverageRating = rating?.AverageRating;
            item.TotalReviews = rating?.TotalReviews;
            item.IncludedInPlan = planTypeIds?.Contains(p.PublicationType.PublicationTypeId);
            items.Add(item);
        }

        return new CatalogPage_dto
        {
            Page = filters.Page,
            PageSize = filters.PageSize,
            TotalItems = totalItems,
            TotalPages = (int)Math.Ceiling(totalItems / (double)filters.PageSize),
            Items = items
        };
    }

    // US017 - detalhe de uma publicação do catálogo
    public async Task<Catalog2detail_dto> GetCatalogPublicationById(long id, string? readerId = null)
    {
        Publication? publication = await _repo.GetPublicationById(id);

        // uma publicação que não está PUBLICADA não faz parte do catálogo
        if (publication == null || publication.Status != PublicationStatus.Published)
        {
            throw new NotFoundException("A publicação indicada não existe no catálogo.");
        }

        // US037 - classificação média e, para um leitor identificado, se a publicação está incluída no plano
        HashSet<long>? planTypeIds = await GetPlanPublicationTypeIds(readerId);
        Dictionary<long, PublicationRating>? ratings = await GetRatings(new List<long> { publication.PublicationId });

        Catalog2detail_dto detail = CatalogDetail(publication);
        PublicationRating? rating = GetRating(ratings, publication.PublicationId);
        detail.AverageRating = rating?.AverageRating;
        detail.TotalReviews = rating?.TotalReviews;
        detail.IncludedInPlan = planTypeIds?.Contains(publication.PublicationType.PublicationTypeId);
        return detail;
    }

    // US037 - classificação média das publicações, pedida à LEITURA_BE;
    // se a LEITURA_BE não estiver disponível, o catálogo continua a funcionar, mas sem a classificação (null)
    private async Task<Dictionary<long, PublicationRating>?> GetRatings(List<long> publicationIds)
    {
        if (publicationIds.Count == 0)
        {
            return new Dictionary<long, PublicationRating>();
        }

        try
        {
            return await _leituraRepo.GetRatings(publicationIds);
        }
        catch (Exception e) when (e is HttpRequestException || e is TaskCanceledException || e is BadGatewayException
                                  || e is JsonException || e is KeyNotFoundException || e is InvalidOperationException)
        {
            return null;
        }
    }

    // classificação de uma publicação: null se a LEITURA_BE não respondeu; média 0 se ainda não tem avaliações
    private static PublicationRating? GetRating(Dictionary<long, PublicationRating>? ratings, long publicationId)
    {
        if (ratings == null)
        {
            return null;
        }
        return ratings.TryGetValue(publicationId, out PublicationRating? rating)
            ? rating
            : new PublicationRating { AverageRating = 0, TotalReviews = 0 };
    }

    // US037 - tipos de publicação incluídos no plano da subscrição ativa do leitor
    // null -> nenhum leitor identificado; vazio -> o leitor não tem subscrição ativa
    private async Task<HashSet<long>?> GetPlanPublicationTypeIds(string? readerId)
    {
        if (string.IsNullOrWhiteSpace(readerId))
        {
            return null;
        }

        if (!Regex.IsMatch(readerId, "^[0-9a-fA-F]{24}$"))
        {
            throw new BadRequestException("O readerId tem de ser um id com 24 caracteres hexadecimais.");
        }

        long? planId;
        try
        {
            planId = await _leituraRepo.GetActivePlanId(readerId);
        }
        catch (HttpRequestException e)
        {
            throw new ServiceUnavailableException("A LEITURA_BE está indisponível.", e);
        }
        catch (TaskCanceledException e)
        {
            throw new ServiceUnavailableException("A LEITURA_BE não respondeu a tempo.", e);
        }
        catch (Exception e) when (e is JsonException || e is KeyNotFoundException || e is InvalidOperationException)
        {
            throw new BadGatewayException("Resposta inválida da LEITURA_BE.", e);
        }

        if (planId == null)
        {
            return new HashSet<long>();
        }

        SubscriptionPlan? plan = await _planRepo.GetSubscriptionPlanById(planId.Value);
        if (plan == null)
        {
            return new HashSet<long>();
        }
        return plan.PublicationTypes.Select(t => t.PublicationTypeId).ToHashSet();
    }

    // um filtro vazio é o mesmo que não filtrar; a comparação não distingue maiúsculas
    private static string? Normalize(string? value)
    {
        return string.IsNullOrWhiteSpace(value) ? null : value.Trim().ToLower();
    }

    private Catalog2listing_dto CatalogListItem(Publication p)
    {
        return new Catalog2listing_dto
        {
            PublicationId = p.PublicationId,
            Cover = p.Cover,
            Title = p.Title,
            Authors = p.Authors.Select(a => a.Name).ToList(),
            PublicationType = p.PublicationType.Designation
        };
    }

    private Catalog2detail_dto CatalogDetail(Publication p)
    {
        return new Catalog2detail_dto
        {
            PublicationId = p.PublicationId,
            Title = p.Title,
            Publisher = p.Publisher.Name,
            Authors = p.Authors.Select(a => a.Name).ToList(),
            PublicationType = p.PublicationType.Designation,
            Genres = p.Genres.Select(g => g.Designation).ToList(),
            Language = p.Language,
            EditionDate = p.EditionDate,
            Synopsis = p.Synopsis,
            Cover = p.Cover,
            FileFormat = p.FileFormat,
            Extension = p.Extension,
            ExtensionUnit = p.PublicationType.ExtensionUnit.ToString(),
            AllowsHighlights = p.PublicationType.AllowsHighlights,
            Isbn = p.Isbn,
            Issn = p.Issn,
            IssueNumber = p.IssueNumber
        };
    }
}
