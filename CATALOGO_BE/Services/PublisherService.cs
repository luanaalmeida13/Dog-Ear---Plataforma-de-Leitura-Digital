using System.Net.Mail;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Utils;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Services;

public class PublisherService
{
    private PublisherRepository _repo;
    public PublisherService(CatalogContext context)
    {
        _repo = new PublisherRepository(context);
    }

    public async Task<List<Publisher2listing_dto>> GetPublishers()
    {
        List<Publisher> allPublishers = await _repo.GetAllPublishersFromDataBase();

        return allPublishers.Select(p => PublisherListItem(p)).ToList();
    }

    public async Task<Publisher2detail_dto> GetPublisherByValue(string value)
    {
        Publisher publisher = await _repo.GetPublisherByValue(value) ?? throw new NotFoundException("A editora indicada não existe.");

        return PublisherDetail(publisher);
    }

    // US007 - registar
    public async Task<Publisher2detail_dto> CreateNewPublisher(Publisher2create_dto info)
    {
        string name = ValidateRequired(info.Name, "O nome é obrigatório.");
        string nipc = ValidateNipc(info.Nipc);
        string email = ValidateEmail(info.Email);
        string address = ValidateRequired(info.Address, "A morada é obrigatória.");

        // verifica antes de gravar, para devolver 409 com uma mensagem clara em vez de um erro da base de dados
        if (await _repo.GetPublisherByNipc(nipc) != null)
        {
            throw new ConflictException("Já existe uma editora com este NIPC.");
        }

        Publisher newPublisher = new Publisher
        {
            PublisherId = await _repo.GetNewPublisherId(),
            Name = name,
            Nipc = nipc,
            Email = email,
            Address = address
        };

        try
        {
            return PublisherDetail(await _repo.AddPublisher(newPublisher));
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

    private static string ValidateNipc(string? nipc)
    {
        string trimmed = nipc?.Trim() ?? "";
        if (!NipcValidator.IsValid(trimmed))
        {
            throw new BadRequestException("O NIPC é inválido (deve ter 9 dígitos e um dígito de controlo válido).");
        }
        return trimmed;
    }

    private static string ValidateEmail(string? email)
    {
        string trimmed = ValidateRequired(email, "O email é obrigatório.");

        // MailAddress.TryCreate também aceita "Nome <a@b.pt>", por isso comparamos com o texto original
        if (!MailAddress.TryCreate(trimmed, out MailAddress? address) || address.Address != trimmed || !address.Host.Contains('.'))
        {
            throw new BadRequestException("O email é inválido.");
        }
        return trimmed;
    }

    private Publisher2listing_dto PublisherListItem(Publisher p)
    {
        return new Publisher2listing_dto
        {
            PublisherId = p.PublisherId,
            Name = p.Name
        };
    }

    private Publisher2detail_dto PublisherDetail(Publisher p)
    {
        return new Publisher2detail_dto
        {
            PublisherId = p.PublisherId,
            Name = p.Name,
            Nipc = p.Nipc,
            Email = p.Email,
            Address = p.Address
        };
    }
}