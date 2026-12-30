using CATALOGO_BE.Models;
using Microsoft.EntityFrameworkCore;
public interface IPublicationsRepository{
Task<Publication?> GetByIdAsync(int id);
    Task<PublicationChangeRequest> AddChangeRequest(PublicationChangeRequest request);
    Task UpdateAsync(Publication publication);
    
    Task<List<Publication>> GetPendingSubmissions();
    Task<List<PublicationChangeRequest>> GetPendingChangeRequests();
    }