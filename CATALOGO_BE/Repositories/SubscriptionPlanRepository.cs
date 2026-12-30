using CATALOGO_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace CATALOGO_BE.Repositories;

public class SubscriptionPlanRepository
{
    private CatalogContext _context;
    public SubscriptionPlanRepository(CatalogContext context)
    {
        _context = context;
    }

    public async Task<List<SubscriptionPlan>> GetAllSubscriptionPlansFromDataBase()
    {
        return await _context.SubscriptionPlans.Include(p => p.PublicationTypes).ToListAsync();
    }

    public async Task<List<SubscriptionPlan>> GetActiveSubscriptionPlans()
    {
        return await _context.SubscriptionPlans.Include(p => p.PublicationTypes)
                                               .Where(p => p.IsActive)
                                               .OrderBy(p => p.Price)
                                               .ToListAsync();
    }

    public async Task<SubscriptionPlan?> GetSubscriptionPlanById(long id)
    {
        return await _context.SubscriptionPlans.Include(p => p.PublicationTypes).FirstOrDefaultAsync(p => p.SubscriptionPlanId == id);
    }

    public async Task<SubscriptionPlan?> GetSubscriptionPlanByCode(string code)
    {
        // o código é único sem distinguir maiúsculas de minúsculas 
        string normalized = code.ToUpper();
        return await _context.SubscriptionPlans.Include(p => p.PublicationTypes).FirstOrDefaultAsync(p => p.Code.ToUpper() == normalized);
    }

    public async Task<SubscriptionPlan?> GetSubscriptionPlanByValue(string value)
    {
        if (long.TryParse(value, out long id))
            return await this.GetSubscriptionPlanById(id);
        else
            return await this.GetSubscriptionPlanByCode(value);
    }

    public async Task<List<PublicationType>> GetPublicationTypesByIds(List<long> ids)
    {
        return await _context.PublicationTypes.Where(t => ids.Contains(t.PublicationTypeId)).ToListAsync();
    }

    public async Task<SubscriptionPlan> AddSubscriptionPlan(SubscriptionPlan subscriptionPlan)
    {
        var newSubscriptionPlan = await _context.SubscriptionPlans.AddAsync(subscriptionPlan);

        await _context.SaveChangesAsync();
        return newSubscriptionPlan.Entity;
    }

    public async Task<SubscriptionPlan> UpdateSubscriptionPlan(SubscriptionPlan subscriptionPlan)
    {
        _context.Entry(subscriptionPlan).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return subscriptionPlan;
    }

    public async Task<long> GetNewSubscriptionPlanId()
    {
        SubscriptionPlan? theAuxPlan = await _context.SubscriptionPlans.OrderByDescending(p => p.SubscriptionPlanId).FirstOrDefaultAsync();

        if (theAuxPlan == null) return 1;
        else
            return theAuxPlan.SubscriptionPlanId + 1;
    }
}
