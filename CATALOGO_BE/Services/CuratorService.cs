using System.Net.Mail;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Services;

public class CuratorService
{
    private CuratorRepository _repo;

    public CuratorService(CatalogContext context)
    {
        _repo = new CuratorRepository(context);
    }

    public async Task<List<Curator2detail_dto>> GetCurators()
    {
        List<Curator> allCurators = await _repo.GetAllCuratorsFromDataBase();
        return allCurators.Select(c => CuratorDetail(c)).ToList();
    }

    public async Task<Curator2detail_dto> GetCuratorById(long id)
    {
        Curator curator = await _repo.GetCuratorById(id) ?? throw new NotFoundException("O curador indicado não existe.");
        return CuratorDetail(curator);
    }

    // registar um curador (a identificação de quem aprova na US016)
    public async Task<Curator2detail_dto> CreateNewCurator(Curator2create_dto info)
    {
        string name = ValidateRequired(info.Name, "O nome é obrigatório.");
        string email = ValidateEmail(info.Email);

        if (await _repo.GetCuratorByEmail(email) != null)
        {
            throw new ConflictException("Já existe um curador com este email.");
        }

        Curator newCurator = new Curator
        {
            CuratorId = await _repo.GetNewCuratorId(),
            Name = name,
            Email = email
        };

        try
        {
            return CuratorDetail(await _repo.AddCurator(newCurator));
        }
        catch (DbUpdateException e)
        {
            throw new ConflictException(e.Message);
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

    private static string ValidateEmail(string? email)
    {
        string trimmed = ValidateRequired(email, "O email é obrigatório.");
        if (!MailAddress.TryCreate(trimmed, out MailAddress? address) || address.Address != trimmed || !address.Host.Contains('.'))
        {
            throw new BadRequestException("O email é inválido.");
        }
        return trimmed;
    }

    private Curator2detail_dto CuratorDetail(Curator c)
    {
        return new Curator2detail_dto
        {
            CuratorId = c.CuratorId,
            Name = c.Name,
            Email = c.Email
        };
    }
}
