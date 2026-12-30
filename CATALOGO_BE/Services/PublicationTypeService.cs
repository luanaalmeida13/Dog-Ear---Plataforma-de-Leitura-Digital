using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Services;

public class PublicationTypeService
{
    private PublicationTypeRepository _repo;
    public PublicationTypeService(CatalogContext context)
    {
        _repo = new PublicationTypeRepository(context);
    }

    public async Task<List<PublicationType2listing_dto>> GetPublicationTypes()
    {
        List<PublicationType> allTypes = await _repo.GetAllPublicationTypesFromDataBase();

        return allTypes.Select(t => PublicationTypeListItem(t)).ToList();
    }

    public async Task<PublicationType2detail_dto> GetPublicationTypeByValue(string value)
    {
        PublicationType? publicationType = await _repo.GetPublicationTypeByValue(value) ?? throw new NotFoundException("O tipo de publicação indicado não existe.");

        return PublicationTypeDetail(publicationType);
    }

    // US001
    public async Task<PublicationType2detail_dto> CreateNewPublicationType(PublicationType2create_dto info)
    {
        string designation = ValidateDesignation(info.Designation);
        ExtensionUnit extensionUnit = ParseExtensionUnit(info.ExtensionUnit);
        ValidateHighlights(extensionUnit, info.AllowsHighlights);
        List<string> acceptedFormats = NormalizeFormats(info.AcceptedFormats);

        // verifica antes de gravar, para devolver 409 com uma mensagem clara em vez de um erro da base de dados
        if (await _repo.GetPublicationTypeByDesignation(designation) != null)
        {
            throw new ConflictException("Já existe um tipo de publicação com esta designação.");
        }

        PublicationType newPublicationType = new PublicationType
        {
            PublicationTypeId = await _repo.GetNewPublicationTypeId(),
            Designation = designation,
            ExtensionUnit = extensionUnit,
            AllowsHighlights = info.AllowsHighlights,
            AcceptedFormats = acceptedFormats,
            IsActive = true
        };

        try
        {
            return PublicationTypeDetail(await _repo.AddPublicationType(newPublicationType));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }

    // US002 - alterar
    public async Task<PublicationType2detail_dto> UpdatePublicationType(string value, PublicationType2update_dto info)
    {
        PublicationType theExistingType = await _repo.GetPublicationTypeByValue(value) ?? throw new NotFoundException("O tipo de publicação indicado não existe.");

        string designation = theExistingType.Designation;
        if (info.Designation != null)
        {
            designation = ValidateDesignation(info.Designation);

            PublicationType? sameDesignation = await _repo.GetPublicationTypeByDesignation(designation);
            if (sameDesignation != null && sameDesignation.PublicationTypeId != theExistingType.PublicationTypeId)
            {
                throw new ConflictException("Já existe um tipo de publicação com esta designação.");
            }
        }

        ExtensionUnit extensionUnit = info.ExtensionUnit != null ? ParseExtensionUnit(info.ExtensionUnit) : theExistingType.ExtensionUnit;
        bool allowsHighlights = info.AllowsHighlights ?? theExistingType.AllowsHighlights;
        // valida a combinação final (ex.: passar para Minute num tipo que admite destaques)
        ValidateHighlights(extensionUnit, allowsHighlights);
        List<string> acceptedFormats = info.AcceptedFormats != null ? NormalizeFormats(info.AcceptedFormats) : theExistingType.AcceptedFormats;

        theExistingType.Designation = designation;
        theExistingType.ExtensionUnit = extensionUnit;
        theExistingType.AllowsHighlights = allowsHighlights;
        theExistingType.AcceptedFormats = acceptedFormats;

        try
        {
            return PublicationTypeDetail(await _repo.UpdatePublicationType(theExistingType));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
        }
    }

    // US002 - inativar (ou voltar a ativar)
    // um tipo inativo não pode ser usado em novas submissões; as publicações existentes não são afetadas
    public async Task<PublicationType2detail_dto> UpdatePublicationTypeStatus(string value, bool isActive)
    {
        PublicationType theExistingType = await _repo.GetPublicationTypeByValue(value) ?? throw new NotFoundException("O tipo de publicação indicado não existe.");

        theExistingType.IsActive = isActive;

        return PublicationTypeDetail(await _repo.UpdatePublicationType(theExistingType));
    }

    private static string ValidateDesignation(string? designation)
    {
        if (string.IsNullOrWhiteSpace(designation))
        {
            throw new BadRequestException("A designação é obrigatória.");
        }
        return designation.Trim();
    }

    private static ExtensionUnit ParseExtensionUnit(string? value)
    {
        // Enum.TryParse também aceita números ("0", "1"), que não queremos aceitar
        if (int.TryParse(value, out _) || !Enum.TryParse(value, true, out ExtensionUnit extensionUnit))
        {
            throw new BadRequestException("A unidade de extensão deve ser Page (página) ou Minute (minuto).");
        }
        return extensionUnit;
    }

    private static void ValidateHighlights(ExtensionUnit extensionUnit, bool allowsHighlights)
    {
        // os destaques aplicam-se apenas a publicações de texto (os audiolivros não admitem destaques)
        if (extensionUnit == ExtensionUnit.Minute && allowsHighlights)
        {
            throw new BadRequestException("Os tipos de publicação medidos em minutos não podem permitir destaques.");
        }
    }

    private static List<string> NormalizeFormats(List<string>? formats)
    {
        if (formats == null || formats.Count == 0)
        {
            throw new BadRequestException("É necessário indicar pelo menos um formato de ficheiro aceite.");
        }

        if (formats.Any(f => string.IsNullOrWhiteSpace(f) || !f.Trim().All(char.IsAsciiLetterOrDigit)))
        {
            throw new BadRequestException("Formato de ficheiro inválido (ex.: EPUB, PDF, MP3).");
        }

        return formats.Select(f => f.Trim().ToUpper())
                      .Distinct()
                      .ToList();
    }

    private PublicationType2listing_dto PublicationTypeListItem(PublicationType t)
    {
        return new PublicationType2listing_dto
        {
            PublicationTypeId = t.PublicationTypeId,
            Designation = t.Designation,
            IsActive = t.IsActive
        };
    }

    private PublicationType2detail_dto PublicationTypeDetail(PublicationType t)
    {
        return new PublicationType2detail_dto
        {
            PublicationTypeId = t.PublicationTypeId,
            Designation = t.Designation,
            ExtensionUnit = t.ExtensionUnit.ToString(),
            AllowsHighlights = t.AllowsHighlights,
            AcceptedFormats = t.AcceptedFormats,
            IsActive = t.IsActive
        };
    }
}
