using System.Text.Json;
using System.Text.RegularExpressions;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Services;

public class PublicationService
{
    private readonly IPublicationsRepository _repository = null!;

    // estados de um pedido de alteração (US013/US016)
    private const string ChangeRequestPending = "PENDENTE";
    private const string ChangeRequestApproved = "APROVADO";
    private const string ChangeRequestRejected = "REJEITADO";

    private PublicationRepository _repo = null!;
    private PublisherRepository _publisherRepo = null!;
    private PublicationTypeRepository _publicationTypeRepo = null!;
    private AuthorRepository _authorRepo = null!;
    private GenreRepository _genreRepo = null! ;
    private LeituraRepository _leituraRepo = null!;           // US036
    private CuratorRepository _curatorRepo = null!;           // US016


    public PublicationService(CatalogContext context, HttpClient leituraClient)
    {
        // todos os repositórios partilham o mesmo contexto, para que as entidades carregadas
        // (editora, tipo, autores, géneros) sejam reconhecidas pelo EF ao gravar a publicação
        _repo = new PublicationRepository(context);
        _repository = _repo; //adicionei isto pq o retirar tava a dar erro(mas sem crashar)
        _publisherRepo = new PublisherRepository(context);
        _publicationTypeRepo = new PublicationTypeRepository(context);
        _authorRepo = new AuthorRepository(context);
        _genreRepo = new GenreRepository(context);
        _leituraRepo = new LeituraRepository(leituraClient);
        _curatorRepo = new CuratorRepository(context);
    }

    public async Task<List<Publication2listing_dto>> GetPublications()
    {
        List<Publication> allPublications = await _repo.GetAllPublicationsFromDataBase();

        return allPublications.Select(p => PublicationListItem(p)).ToList();
    }

    public async Task<Publication2detail_dto> GetPublicationById(long id)
    {
        Publication publication = await _repo.GetPublicationById(id) ?? throw new NotFoundException("A publicação indicada não existe.");

        return PublicationDetail(publication);
    }
        // US011 - listar as publicações de uma editora
    public async Task<List<Publication2listing_dto>> GetPublicationsByPublisher(long publisherId)
    {
        if (await _publisherRepo.GetPublisherById(publisherId) == null)
        {
            throw new NotFoundException("A editora indicada não existe.");
        }

        List<Publication> publications = await _repo.GetPublicationsByPublisher(publisherId);

        return publications.Select(p => PublicationListItem(p)).ToList();
    }

    // US011 - listar as publicações de uma editora, filtrando por estado
    public async Task<List<Publication2listing_dto>> GetPublicationsByPublisherAndStatus(long publisherId, string status)
    {
        if (await _publisherRepo.GetPublisherById(publisherId) == null)
        {
            throw new NotFoundException("A editora indicada não existe.");
        }

        PublicationStatus publicationStatus = ParseStatus(status);

        List<Publication> publications = await _repo.GetPublicationsByPublisherAndStatus(publisherId, publicationStatus);

        return publications.Select(p => PublicationListItem(p)).ToList();
    }

    // US010 - submeter uma publicação
    public async Task<Publication2detail_dto> CreateNewPublication(Publication2create_dto info)
    {
        // 1. campos simples
        string title = ValidateRequired(info.Title, "O título é obrigatório.");
        string synopsis = ValidateRequired(info.Synopsis, "A sinopse é obrigatória.");
        string language = ValidateLanguage(info.Language);
        string cover = ValidateCover(info.Cover);
        string file = ValidateRequired(info.File, "O ficheiro é obrigatório.");

        if (info.EditionDate == default)
        {
            throw new BadRequestException("A data de edição é obrigatória.");
        }

        if (info.Extension <= 0)
        {
            throw new BadRequestException("A extensão deve ser um número positivo (páginas ou minutos).");
        }

        // 2. editora
        Publisher publisher = await _publisherRepo.GetPublisherById(info.PublisherId) ?? throw new NotFoundException("A editora indicada não existe.");

        // 3. tipo de publicação: tem de existir e estar ativo
        PublicationType publicationType = await _publicationTypeRepo.GetPublicationTypeById(info.PublicationTypeId) ?? throw new NotFoundException("O tipo de publicação indicado não existe.");

        if (!publicationType.IsActive)
        {
            throw new BadRequestException("O tipo de publicação está inativo e não pode ser usado em novas submissões.");
        }

        // 4. autores: um ou mais, todos existentes
        List<Author> authors = await GetAuthors(info.AuthorIds);

        // 5. géneros: um ou mais, todos existentes e ativos
        List<Genre> genres = await GetGenres(info.GenreIds);

        // 6. o formato do ficheiro tem de ser compatível com o tipo
        string fileFormat = ParseFileFormat(file);

        if (!publicationType.AcceptedFormats.Contains(fileFormat))
        {
            throw new BadRequestException($"O formato de ficheiro '{fileFormat}' não é aceite pelo tipo de publicação '{publicationType.Designation}' (aceites: {string.Join(", ", publicationType.AcceptedFormats)}).");
        }

        // 7. ISBN (opcional) ou ISSN + número (periódicas)
        if (!string.IsNullOrWhiteSpace(info.Isbn) && !string.IsNullOrWhiteSpace(info.Issn))
        {
            throw new BadRequestException("Uma publicação não pode ter ISBN e ISSN em simultâneo.");
        }

        ValidateIdentifierForType(publicationType, info.Isbn, info.Issn);

        string? isbn = await ValidateIsbn(info.Isbn);
        (string? issn, int? issueNumber) = await ValidateIssn(info.Issn, info.IssueNumber);

        Publication newPublication = new Publication
        {
            PublicationId = await _repo.GetNewPublicationId(),
            Title = title,
            Synopsis = synopsis,
            Language = language,
            EditionDate = info.EditionDate,
            Cover = cover,
            File = file,
            FileFormat = fileFormat,
            Extension = info.Extension,
            Isbn = isbn,
            Issn = issn,
            IssueNumber = issueNumber,
            Status = PublicationStatus.Submitted,
            SubmissionDate = DateTime.UtcNow,
            Publisher = publisher,
            PublicationType = publicationType,
            Authors = authors,
            Genres = genres
        };

        try
        {
            return PublicationDetail(await _repo.AddPublication(newPublication));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }
    
        // US012 - corrigir e voltar a submeter uma publicação REJEITADA
    public async Task<Publication2detail_dto> ResubmitPublication(long id, Publication2update_dto info)
    {
        // 1. a publicação tem de existir, pertencer à editora e estar rejeitada
        Publication publication = await _repo.GetPublicationById(id) ?? throw new NotFoundException("A publicação indicada não existe.");

        if (publication.Publisher.PublisherId != info.PublisherId)
        {
            throw new ForbiddenException("Apenas a editora que submeteu a publicação a pode ressubmeter.");
        }

        if (publication.Status != PublicationStatus.Rejected)
        {
            throw new BadRequestException($"Apenas publicações rejeitadas podem ser ressubmetidas (estado atual: {publication.Status}).");
        }

        // 2. campos simples (mesmas regras da US010)
        string title = ValidateRequired(info.Title, "O título é obrigatório.");
        string synopsis = ValidateRequired(info.Synopsis, "A sinopse é obrigatória.");
        string language = ValidateLanguage(info.Language);
        string cover = ValidateCover(info.Cover);
        string file = ValidateRequired(info.File, "O ficheiro é obrigatório.");

        if (info.EditionDate == default)
        {
            throw new BadRequestException("A data de edição é obrigatória.");
        }

        if (info.Extension <= 0)
        {
            throw new BadRequestException("A extensão deve ser um número positivo (páginas ou minutos).");
        }

        // 3. tipo de publicação: tem de existir e estar ativo
        PublicationType publicationType = await _publicationTypeRepo.GetPublicationTypeById(info.PublicationTypeId) ?? throw new NotFoundException("O tipo de publicação indicado não existe.");

        if (!publicationType.IsActive)
        {
            throw new BadRequestException("O tipo de publicação está inativo e não pode ser usado em novas submissões.");
        }

        // 4. autores e géneros
        List<Author> authors = await GetAuthors(info.AuthorIds);
        List<Genre> genres = await GetGenres(info.GenreIds);

        // 5. o formato do ficheiro tem de ser compatível com o tipo
        string fileFormat = ParseFileFormat(file);

        if (!publicationType.AcceptedFormats.Contains(fileFormat))
        {
            throw new BadRequestException($"O formato de ficheiro '{fileFormat}' não é aceite pelo tipo de publicação '{publicationType.Designation}' (aceites: {string.Join(", ", publicationType.AcceptedFormats)}).");
        }

        // 6. ISBN ou ISSN + número; a própria publicação não conta como duplicado
        if (!string.IsNullOrWhiteSpace(info.Isbn) && !string.IsNullOrWhiteSpace(info.Issn))
        {
            throw new BadRequestException("Uma publicação não pode ter ISBN e ISSN em simultâneo.");
        }

        ValidateIdentifierForType(publicationType, info.Isbn, info.Issn);

        string? isbn = await ValidateIsbn(info.Isbn, publication.PublicationId);
        (string? issn, int? issueNumber) = await ValidateIssn(info.Issn, info.IssueNumber, publication.PublicationId);

        // 7. aplicar as correções; a editora não muda
        publication.Title = title;
        publication.Synopsis = synopsis;
        publication.Language = language;
        publication.EditionDate = info.EditionDate;
        publication.Cover = cover;
        publication.File = file;
        publication.FileFormat = fileFormat;
        publication.Extension = info.Extension;
        publication.Isbn = isbn;
        publication.Issn = issn;
        publication.IssueNumber = issueNumber;
        publication.PublicationType = publicationType;
        publication.Authors = authors;
        publication.Genres = genres;

        // 8. volta a SUBMETIDA, como uma submissão nova para a fila do curador (US015)
        publication.Status = PublicationStatus.Submitted;
        publication.SubmissionDate = DateTime.UtcNow;
        publication.RejectionReason = null;

        try
        {
            return PublicationDetail(await _repo.UpdatePublication(publication));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }

    // US013 - pedir a alteração dos metadados de uma publicação PUBLICADA
    public async Task<bool> RequestMetadataUpdate(long id, PublicationUpdate_dto info)
    {
        Publication publication = await _repo.GetPublicationById(id) ?? throw new NotFoundException("Publicação não encontrada.");

        if (publication.Status != PublicationStatus.Published)
        {
            throw new BadRequestException("Apenas é possível pedir alteração de metadados para publicações PUBLICADA.");
        }

        // uma publicação só pode ter um pedido de alteração pendente de cada vez
        if (await _repo.HasPendingChangeRequest(id))
        {
            throw new ConflictException("Já existe um pedido de alteração pendente para esta publicação.");
        }

        PublicationChangeRequest request = new PublicationChangeRequest
        {
            PublicationId = id,
            ProposedTitle = info.ProposedTitle,
            ProposedSynopsis = info.ProposedSynopsis,
            RequestStatus = ChangeRequestPending,
            RequestDate = DateTime.UtcNow
        };

        await _repo.AddChangeRequest(request);

        return true;
    }

    // US016 - aprovar uma publicação SUBMETIDA: passa a PUBLICADA e fica registada a data e o curador
    public async Task<Publication2detail_dto> ApprovePublication(long id, Publication2approve_dto info)
    {
        Curator curator = await GetCurator(info.CuratorId);

        Publication publication = await GetSubmittedPublication(id);

        publication.Status = PublicationStatus.Published;
        publication.ApprovalDate = DateTime.UtcNow;
        publication.ApprovedBy = curator;
        publication.RejectionReason = null;

        return PublicationDetail(await _repo.UpdatePublication(publication));
    }

    // US016 - rejeitar uma publicação SUBMETIDA: passa a REJEITADA, com o motivo (obrigatório)
    public async Task<Publication2detail_dto> RejectPublication(long id, Publication2reject_dto info)
    {
        string reason = ValidateRequired(info.Reason, "O motivo da rejeição é obrigatório.");

        Publication publication = await GetSubmittedPublication(id);

        publication.Status = PublicationStatus.Rejected;
        publication.RejectionReason = reason;

        return PublicationDetail(await _repo.UpdatePublication(publication));
    }

    // US016 - aprovar um pedido de alteração PENDENTE: os metadados propostos passam para a publicação
    public async Task<PublicationChangeRequest2detail_dto> ApproveChangeRequest(int requestId, Publication2approve_dto info)
    {
        Curator curator = await GetCurator(info.CuratorId);

        PublicationChangeRequest request = await GetPendingChangeRequest(requestId);

        // até à aprovação mantém-se visível a versão anterior; só agora a publicação é alterada
        if (!string.IsNullOrWhiteSpace(request.ProposedTitle)) request.Publication.Title = request.ProposedTitle.Trim();
        if (!string.IsNullOrWhiteSpace(request.ProposedSynopsis)) request.Publication.Synopsis = request.ProposedSynopsis.Trim();

        request.RequestStatus = ChangeRequestApproved;
        request.ApprovalDate = DateTime.UtcNow;
        request.ApprovedBy = curator;

        return ChangeRequestDetail(await _repo.UpdateChangeRequest(request));
    }

    // US016 - rejeitar um pedido de alteração PENDENTE, com o motivo (obrigatório); a publicação não é alterada
    public async Task<PublicationChangeRequest2detail_dto> RejectChangeRequest(int requestId, Publication2reject_dto info)
    {
        string reason = ValidateRequired(info.Reason, "O motivo da rejeição é obrigatório.");

        PublicationChangeRequest request = await GetPendingChangeRequest(requestId);

        request.RequestStatus = ChangeRequestRejected;
        request.RejectionReason = reason;

        return ChangeRequestDetail(await _repo.UpdateChangeRequest(request));
    }

    // US016 - o curador que aprova tem de estar registado (api/Curators)
    private async Task<Curator> GetCurator(long? curatorId)
    {
        if (!curatorId.HasValue)
        {
            throw new BadRequestException("O curador é obrigatório (curatorId).");
        }
        return await _curatorRepo.GetCuratorById(curatorId.Value) ?? throw new NotFoundException("O curador indicado não existe.");
    }

    private async Task<Publication> GetSubmittedPublication(long id)
    {
        Publication publication = await _repo.GetPublicationById(id) ?? throw new NotFoundException("A publicação indicada não existe.");

        if (publication.Status != PublicationStatus.Submitted)
        {
            throw new BadRequestException($"Apenas publicações submetidas podem ser aprovadas ou rejeitadas (estado atual: {publication.Status}).");
        }
        return publication;
    }

    private async Task<PublicationChangeRequest> GetPendingChangeRequest(int requestId)
    {
        PublicationChangeRequest request = await _repo.GetChangeRequestById(requestId) ?? throw new NotFoundException("O pedido de alteração indicado não existe.");

        if (request.RequestStatus != ChangeRequestPending)
        {
            throw new BadRequestException($"Apenas pedidos de alteração pendentes podem ser aprovados ou rejeitados (estado atual: {request.RequestStatus}).");
        }
        return request;
    }

    private async Task<List<Author>> GetAuthors(List<long>? authorIds)
    {
        if (authorIds == null || authorIds.Count == 0)
        {
            throw new BadRequestException("É necessário indicar pelo menos um autor.");
        }

        List<long> ids = authorIds.Distinct().ToList();
        List<Author> authors = await _authorRepo.GetAuthorsByIds(ids);

        List<long> missingIds = ids.Except(authors.Select(a => a.AuthorId)).ToList();
        if (missingIds.Count > 0)
        {
            throw new NotFoundException($"Os seguintes autores não existem: {string.Join(", ", missingIds)}.");
        }

        return authors;
    }

    private async Task<List<Genre>> GetGenres(List<long>? genreIds)
    {
        if (genreIds == null || genreIds.Count == 0)
        {
            throw new BadRequestException("É necessário indicar pelo menos um género.");
        }

        List<long> ids = genreIds.Distinct().ToList();
        List<Genre> genres = await _genreRepo.GetGenresByIds(ids);

        List<long> missingIds = ids.Except(genres.Select(g => g.GenreId)).ToList();
        if (missingIds.Count > 0)
        {
            throw new NotFoundException($"Os seguintes géneros não existem: {string.Join(", ", missingIds)}.");
        }

        List<string> inactiveGenres = genres.Where(g => !g.IsActive).Select(g => g.Designation).ToList();
        if (inactiveGenres.Count > 0)
        {
            throw new BadRequestException($"Os seguintes géneros estão inativos: {string.Join(", ", inactiveGenres)}.");
        }

        return genres;
    }

        // publicationId: na US012 é a publicação a corrigir, que pode manter o seu próprio ISBN
    private async Task<string?> ValidateIsbn(string? isbn, long? publicationId = null)
    {
        if (string.IsNullOrWhiteSpace(isbn)) return null;

        string normalizedIsbn = IsbnValidator.Normalize(isbn);

        if (!IsbnValidator.IsValid(normalizedIsbn))
        {
            throw new BadRequestException("O ISBN é inválido (deve ser um ISBN-10 ou ISBN-13 com um dígito de controlo válido).");
        }

        // verifica antes de gravar, para devolver 409 com uma mensagem clara em vez de um erro da base de dados
        Publication? existingPublication = await _repo.GetPublicationByIsbn(normalizedIsbn);
        if (existingPublication != null && existingPublication.PublicationId != publicationId)
        {
            throw new ConflictException("Já existe uma publicação com este ISBN.");
        }

        return normalizedIsbn;
    }

        // publicationId: na US012 é a publicação a corrigir, que pode manter o seu próprio ISSN + número
    private async Task<(string?, int?)> ValidateIssn(string? issn, int? issueNumber, long? publicationId = null)
    {
        if (string.IsNullOrWhiteSpace(issn))
        {
            if (issueNumber.HasValue)
            {
                throw new BadRequestException("O número de edição só pode ser indicado em conjunto com um ISSN.");
            }
            return (null, null);
        }

        string normalizedIssn = IssnValidator.Normalize(issn);

        if (!IssnValidator.IsValid(normalizedIssn))
        {
            throw new BadRequestException("O ISSN é inválido (deve ter 8 caracteres e um dígito de controlo válido).");
        }

        if (!issueNumber.HasValue || issueNumber.Value <= 0)
        {
            throw new BadRequestException("As publicações periódicas (com ISSN) requerem um número de edição positivo.");
        }

        Publication? existingPublication = await _repo.GetPublicationByIssnAndNumber(normalizedIssn, issueNumber.Value);
        if (existingPublication != null && existingPublication.PublicationId != publicationId)
        {
            throw new ConflictException("Já existe uma publicação com este ISSN e número de edição.");
        }

        return (normalizedIssn, issueNumber.Value);
    }

    // tipos de publicação a que o ISBN se aplica (livros) e a que o ISSN se aplica (periódicas), segundo o glossário do caderno de encargos;
    // os tipos definidos pelo administrador (outros nomes) não ficam sujeitos a esta restrição
    private static readonly string[] IsbnTypes = { "ebook", "banda desenhada", "audiolivro" };
    private static readonly string[] PeriodicTypes = { "revista", "jornal" };

    // designação em minúsculas e sem acentos: "Banda Desenhada" == "banda desenhada"
    private static string NormalizeDesignation(string designation)
    {
        string decomposed = designation.Trim().ToLowerInvariant().Normalize(System.Text.NormalizationForm.FormD);
        return new string(decomposed.Where(c => System.Globalization.CharUnicodeInfo.GetUnicodeCategory(c) != System.Globalization.UnicodeCategory.NonSpacingMark).ToArray());
    }

    // US010/US012 - o ISBN só se aplica a Ebooks, Bandas desenhadas e Audiolivros; o ISSN só a publicações periódicas (Revistas)
    private static void ValidateIdentifierForType(PublicationType publicationType, string? isbn, string? issn)
    {
        string designation = NormalizeDesignation(publicationType.Designation);

        if (!string.IsNullOrWhiteSpace(isbn) && PeriodicTypes.Contains(designation))
        {
            throw new BadRequestException($"O tipo de publicação '{publicationType.Designation}' é periódico e não admite ISBN (use ISSN e número de edição).");
        }
        if (!string.IsNullOrWhiteSpace(issn) && IsbnTypes.Contains(designation))
        {
            throw new BadRequestException($"O tipo de publicação '{publicationType.Designation}' não admite ISSN (use ISBN).");
        }
    }

    private static string ValidateRequired(string? value, string message)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            throw new BadRequestException(message);
        }
        return value.Trim();
    }

    private static string ValidateLanguage(string? language)
    {
        string trimmed = ValidateRequired(language, "O idioma é obrigatório.").ToLower();

        // código ISO 639-1: duas letras (pt, en, fr, ...)
        if (!Regex.IsMatch(trimmed, "^[a-z]{2}$"))
        {
            throw new BadRequestException("O idioma deve ser um código ISO 639-1 de duas letras (ex.: pt, en).");
        }
        return trimmed;
    }

    private static string ValidateCover(string? cover)
    {
        string trimmed = ValidateRequired(cover, "A capa é obrigatória.");

        if (!Uri.IsWellFormedUriString(trimmed, UriKind.Absolute))
        {
            throw new BadRequestException("Caminho da capa inválido (deve ser um URL absoluto).");
        }
        return trimmed;
    }

    private static string ParseFileFormat(string file)
    {
        // o formato é a extensão do nome do ficheiro: "livro.epub" -> "EPUB"
        string extension = Path.GetExtension(file).TrimStart('.');

        if (string.IsNullOrWhiteSpace(extension))
        {
            throw new BadRequestException("O ficheiro deve ter uma extensão que indique o seu formato (ex.: livro.epub).");
        }
        return extension.ToUpper();
    }

    private static PublicationStatus ParseStatus(string? status)
    {
        // só aceita o nome exato de um estado (sem distinguir maiúsculas); recusa números e combinações
        string? statusName = Enum.GetNames<PublicationStatus>()
                                 .FirstOrDefault(n => n.Equals(status, StringComparison.OrdinalIgnoreCase));

        if (statusName == null)
        {
            throw new BadRequestException("O estado indicado não existe.");
        }
        return Enum.Parse<PublicationStatus>(statusName);
    }

    private Publication2listing_dto PublicationListItem(Publication p)
    {
        return new Publication2listing_dto
        {
            PublicationId = p.PublicationId,
            Title = p.Title,
            Status = p.Status.ToString(),
            SubmissionDate = p.SubmissionDate,
            // o motivo só faz sentido numa publicação rejeitada
            RejectionReason = p.Status == PublicationStatus.Rejected ? p.RejectionReason : null
        };
    }

    private Publication2detail_dto PublicationDetail(Publication p)
    {
        return new Publication2detail_dto
        {
            PublicationId = p.PublicationId,
            Title = p.Title,
            Publisher = p.Publisher.Name,
            Authors = p.Authors.Select(a => a.Name).ToList(),
            AuthorIds = p.Authors.Select(a => a.AuthorId).ToList(),             // US050
            PublicationType = p.PublicationType.Designation,
            PublicationTypeId = p.PublicationType.PublicationTypeId,            // US050
            Genres = p.Genres.Select(g => g.Designation).ToList(),
            GenreIds = p.Genres.Select(g => g.GenreId).ToList(),                // US050
            Language = p.Language,
            EditionDate = p.EditionDate,
            Synopsis = p.Synopsis,
            Cover = p.Cover,
            File = p.File,
            FileFormat = p.FileFormat,
            Extension = p.Extension,
            ExtensionUnit = p.PublicationType.ExtensionUnit.ToString(),
            Isbn = p.Isbn,
            Issn = p.Issn,
            IssueNumber = p.IssueNumber,
            Status = p.Status.ToString(),
            SubmissionDate = p.SubmissionDate,
            // o motivo só faz sentido numa publicação rejeitada
            RejectionReason = p.Status == PublicationStatus.Rejected ? p.RejectionReason : null,
            ApprovalDate = p.ApprovalDate,
            ApprovedBy = p.ApprovedBy?.Name
        };
    }

    private PublicationChangeRequest2detail_dto ChangeRequestDetail(PublicationChangeRequest r)
    {
        return new PublicationChangeRequest2detail_dto
        {
            Id = r.Id,
            PublicationId = r.PublicationId,
            ProposedTitle = r.ProposedTitle,
            ProposedSynopsis = r.ProposedSynopsis,
            RequestStatus = r.RequestStatus,
            RequestDate = r.RequestDate,
            RejectionReason = r.RejectionReason,
            ApprovalDate = r.ApprovalDate,
            ApprovedBy = r.ApprovedBy?.Name
        };
    }
    // US014 - retirar uma publicação do catálogo (passa ao estado RETIRADA)
    // US036 - só pode ser retirada se não estiver na biblioteca pessoal de nenhum leitor (informação da LEITURA_BE)
    public async Task RetirePublicationAsync(int id)
    {
        var publication = await _repository.GetByIdAsync(id);

        if (publication == null)
        {
            throw new NotFoundException("Publicação não encontrada.");
        }

        if (publication.Status != PublicationStatus.Published)
        {
            throw new ConflictException("Só é possível retirar uma publicação que esteja no estado PUBLICADA.");
        }

        int readers;
        try
        {
            readers = await _leituraRepo.CountReadersWithPublication(publication.PublicationId);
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

        if (readers > 0)
        {
            throw new ConflictException("A publicação não pode ser retirada porque está na biblioteca pessoal de " + readers + " leitor(es).");
        }

        publication.Status = PublicationStatus.Withdrawn;
        await _repository.UpdateAsync(publication);
    }
public async Task<PendingTasksDto> GetCuratorPendingTasksAsync()
{
    var submissions = await _repository.GetPendingSubmissions();
    var changeRequests = await _repository.GetPendingChangeRequests();

    var result = new PendingTasksDto();

    foreach (var pub in submissions)
    {
        result.NewSubmissions.Add(new PendingPublicationDto
        {
            PublicationId = pub.PublicationId,
            Title = pub.Title,
            SubmissionDate = pub.SubmissionDate,
            Isbn = pub.Isbn,
            PublisherName = pub.Publisher?.Name ?? "Desconhecida"
        });
    }

    foreach (var req in changeRequests)
    {
        result.ChangeRequests.Add(new PendingChangeRequestDto
        {
            RequestId = req.Id,
            PublicationId = req.PublicationId,
            OriginalTitle = req.Publication.Title,
            ProposedTitle = req.ProposedTitle,
            ProposedSynopsis = req.ProposedSynopsis,
            RequestDate = req.RequestDate
        });
    }

    return result;
}
}