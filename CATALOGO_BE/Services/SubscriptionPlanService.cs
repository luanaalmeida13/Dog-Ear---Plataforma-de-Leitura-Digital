using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Services;

public class SubscriptionPlanService
{
    private SubscriptionPlanRepository _repo;
    public SubscriptionPlanService(CatalogContext context)
    {
        _repo = new SubscriptionPlanRepository(context);
    }

    public async Task<List<SubscriptionPlan2listing_dto>> GetSubscriptionPlans()
    {
        List<SubscriptionPlan> allPlans = await _repo.GetAllSubscriptionPlansFromDataBase();

        return allPlans.Select(p => SubscriptionPlanListItem(p)).ToList();
    }

    // US006 - consultar os planos ativos e as respetivas condições (utilizador não autenticado)
    public async Task<List<SubscriptionPlan2public_dto>> GetActiveSubscriptionPlans()
    {
        List<SubscriptionPlan> activePlans = await _repo.GetActiveSubscriptionPlans();

        return activePlans.Select(p => SubscriptionPlanPublic(p)).ToList();
    }

    public async Task<SubscriptionPlan2detail_dto> GetSubscriptionPlanByValue(string value)
    {
        SubscriptionPlan subscriptionPlan = await _repo.GetSubscriptionPlanByValue(value) ?? throw new NotFoundException("O plano de subscrição indicado não existe.");

        return SubscriptionPlanDetail(subscriptionPlan);
    }

    // US004
    public async Task<SubscriptionPlan2detail_dto> CreateNewSubscriptionPlan(SubscriptionPlan2create_dto info)
    {
        string code = ValidateCode(info.Code);
        string designation = ValidateDesignation(info.Designation);
        ValidatePrice(info.Price);
        PlanDuration duration = ParseDuration(info.Duration);
        ValidateMaxPublications(info.MaxPublications);
        List<PublicationType> publicationTypes = await GetActivePublicationTypes(info.PublicationTypeIds);

        // verifica antes de gravar, para devolver 409 com uma mensagem clara em vez de um erro da base de dados
        if (await _repo.GetSubscriptionPlanByCode(code) != null)
        {
            throw new ConflictException("Uma subscrição com o mesmo código já existe.");
        }

        SubscriptionPlan newSubscriptionPlan = new SubscriptionPlan
        {
            SubscriptionPlanId = await _repo.GetNewSubscriptionPlanId(),
            Code = code,
            Designation = designation,
            Price = info.Price,
            Duration = duration,
            MaxPublications = info.MaxPublications,
            PublicationTypes = publicationTypes,
            IsActive = true
        };

        try
        {
            return SubscriptionPlanDetail(await _repo.AddSubscriptionPlan(newSubscriptionPlan));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }

    // US005 - alterar
    public async Task<SubscriptionPlan2detail_dto> UpdateSubscriptionPlan(string value, SubscriptionPlan2update_dto info)
    {
        SubscriptionPlan theExistingPlan = await _repo.GetSubscriptionPlanByValue(value) ?? throw new NotFoundException("O plano de subscrição indicado não existe.");

        string code = theExistingPlan.Code;
        if (info.Code != null)
        {
            code = ValidateCode(info.Code);

            SubscriptionPlan? sameCode = await _repo.GetSubscriptionPlanByCode(code);
            if (sameCode != null && sameCode.SubscriptionPlanId != theExistingPlan.SubscriptionPlanId)
            {
                throw new ConflictException("Uma subscrição com o mesmo código já existe.");
            }
        }

        string designation = info.Designation != null ? ValidateDesignation(info.Designation) : theExistingPlan.Designation;

        decimal price = theExistingPlan.Price;
        if (info.Price.HasValue)
        {
            ValidatePrice(info.Price.Value);
            price = info.Price.Value;
        }

        PlanDuration duration = info.Duration != null ? ParseDuration(info.Duration) : theExistingPlan.Duration;

        // não faz sentido indicar um máximo e pedir ao mesmo tempo que o plano seja ilimitado
        if (info.IsUnlimited == true && info.MaxPublications.HasValue)
        {
            throw new BadRequestException("Indique um número máximo de publicações ou que o plano é ilimitado, mas não ambos.");
        }

        int? maxPublications = theExistingPlan.MaxPublications;
        if (info.IsUnlimited == true)
        {
            maxPublications = null;
        }
        else if (info.MaxPublications.HasValue)
        {
            ValidateMaxPublications(info.MaxPublications);
            maxPublications = info.MaxPublications;
        }

        // os tipos indicados têm de existir e estar ativos; se não vierem preenchidos, mantêm-se os atuais
        List<PublicationType>? publicationTypes = null;
        if (info.PublicationTypeIds != null)
        {
            publicationTypes = await GetActivePublicationTypes(info.PublicationTypeIds);
        }

        theExistingPlan.Code = code;
        theExistingPlan.Designation = designation;
        theExistingPlan.Price = price;
        theExistingPlan.Duration = duration;
        theExistingPlan.MaxPublications = maxPublications;
        if (publicationTypes != null)
        {
            theExistingPlan.PublicationTypes.Clear();
            theExistingPlan.PublicationTypes.AddRange(publicationTypes);
        }

        try
        {
            return SubscriptionPlanDetail(await _repo.UpdateSubscriptionPlan(theExistingPlan));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }

    // US005 - inativar (ou voltar a ativar)
    // um plano inativo não pode ser subscrito
    public async Task<SubscriptionPlan2detail_dto> UpdateSubscriptionPlanStatus(string value, bool isActive)
    {
        SubscriptionPlan theExistingPlan = await _repo.GetSubscriptionPlanByValue(value) ?? throw new NotFoundException("O plano de subscrição indicado não existe.");

        theExistingPlan.IsActive = isActive;

        return SubscriptionPlanDetail(await _repo.UpdateSubscriptionPlan(theExistingPlan));
    }

    private static string ValidateCode(string? code)
    {
        if (string.IsNullOrWhiteSpace(code))
        {
            throw new BadRequestException("O código é obrigatório.");
        }

        string trimmed = code.Trim();
        // só letras, dígitos, '-' e '_', e não pode ser só dígitos (senão confunde-se com o id em GET api/SubscriptionPlans/{value})
        if (!trimmed.All(c => char.IsAsciiLetterOrDigit(c) || c == '-' || c == '_') || long.TryParse(trimmed, out _))
        {
            throw new BadRequestException("Código inválido. Só são permitidos letras, dígitos, '-' e '_', e não pode ser só dígitos.");
        }
        return trimmed.ToUpper();
    }

    private static string ValidateDesignation(string? designation)
    {
        if (string.IsNullOrWhiteSpace(designation))
        {
            throw new BadRequestException("A designação é obrigatória.");
        }
        return designation.Trim();
    }

    private static void ValidatePrice(decimal price)
    {
        if (price <= 0)
        {
            throw new BadRequestException("O preço deve ser positivo.");
        }
        if (decimal.Round(price, 2) != price)
        {
            throw new BadRequestException("O preço não pode ter mais do que duas casas decimais.");
        }
    }

    private static PlanDuration ParseDuration(string? value)
    {
        // Enum.TryParse também aceita números ("0", "1"), que não queremos aceitar
        if (int.TryParse(value, out _) || !Enum.TryParse(value, true, out PlanDuration duration))
        {
            throw new BadRequestException("A duração deve ser Monthly (mensal) ou Annual (anual).");
        }
        return duration;
    }

    private static void ValidateMaxPublications(int? maxPublications)
    {
        // null significa ilimitado
        if (maxPublications.HasValue && maxPublications.Value <= 0)
        {
            throw new BadRequestException("O número máximo de publicações deve ser positivo ou não indicado (ilimitado).");
        }
    }

    private async Task<List<PublicationType>> GetActivePublicationTypes(List<long>? ids)
    {
        if (ids == null || ids.Count == 0)
        {
            throw new BadRequestException("É necessário indicar pelo menos um tipo de publicação.");
        }

        List<long> distinctIds = ids.Distinct().ToList();
        List<PublicationType> publicationTypes = await _repo.GetPublicationTypesByIds(distinctIds);

        List<long> missingIds = distinctIds.Except(publicationTypes.Select(t => t.PublicationTypeId)).ToList();
        if (missingIds.Count > 0)
        {
            throw new BadRequestException($"O(s) tipo(s) de publicação com id(s) {string.Join(", ", missingIds)} não existem.");
        }

        List<string> inactiveTypes = publicationTypes.Where(t => !t.IsActive).Select(t => t.Designation).ToList();
        if (inactiveTypes.Count > 0)
        {
            throw new BadRequestException($"O(s) tipo(s) de publicação {string.Join(", ", inactiveTypes)} estão inativos.");
        }

        return publicationTypes;
    }

    private SubscriptionPlan2listing_dto SubscriptionPlanListItem(SubscriptionPlan p)
    {
        return new SubscriptionPlan2listing_dto
        {
            SubscriptionPlanId = p.SubscriptionPlanId,
            Code = p.Code,
            Designation = p.Designation,
            Price = p.Price,
            Duration = p.Duration.ToString(),
            IsActive = p.IsActive
        };
    }

    private SubscriptionPlan2public_dto SubscriptionPlanPublic(SubscriptionPlan p)
    {
        return new SubscriptionPlan2public_dto
        {
            SubscriptionPlanId = p.SubscriptionPlanId,
            Designation = p.Designation,
            Price = p.Price,
            Duration = p.Duration.ToString(),
            MaxPublications = p.MaxPublications,
            IsUnlimited = p.MaxPublications == null,
            PublicationTypes = p.PublicationTypes.Select(t => t.Designation).ToList()
        };
    }

    private SubscriptionPlan2detail_dto SubscriptionPlanDetail(SubscriptionPlan p)
    {
        return new SubscriptionPlan2detail_dto
        {
            SubscriptionPlanId = p.SubscriptionPlanId,
            Code = p.Code,
            Designation = p.Designation,
            Price = p.Price,
            Duration = p.Duration.ToString(),
            MaxPublications = p.MaxPublications,
            IsUnlimited = p.MaxPublications == null,
            PublicationTypes = p.PublicationTypes.Select(t => new PublicationType2listing_dto
            {
                PublicationTypeId = t.PublicationTypeId,
                Designation = t.Designation,
                IsActive = t.IsActive
            }).ToList(),
            IsActive = p.IsActive
        };
    }
}
