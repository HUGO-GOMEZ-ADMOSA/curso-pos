using Microsoft.EntityFrameworkCore;
using POS.Domain.Entities;
using POS.Infrastructure.Commons.Bases.Request;
using POS.Infrastructure.Commons.Bases.Response;
using POS.Infrastructure.Persistences.Contexts;
using POS.Infrastructure.Persistences.Interfaces;

namespace POS.Infrastructure.Persistences.Repositories;

public class CategoryRepository : GenericRepository<Category>, ICategoryRepository
{
    public CategoryRepository(POSContext context) : base(context)
    {
    }

    public async Task<BaseEntityResponse<Category>> ListCategories(BaseFiltersRequest filters)
    {
        var response = new BaseEntityResponse<Category>();

        var categories = GetEntityQuery(x => x.AuditDeleteUser == null && x.AuditDeleteDate == null)
            .AsNoTracking();

        if (filters.NumFilter is not null && !string.IsNullOrEmpty(filters.TextFilter))
        {
            switch (filters.NumFilter)
            {
                 case 1:
                    categories = categories.Where(x => EF.Functions.Collate(x.Name!, "Modern_Spanish_CI_AI").Contains(filters.TextFilter));
                    break;
                case 2:
                    categories = categories.Where(x => EF.Functions.Collate(x.Description!, "Modern_Spanish_CI_AI").Contains(filters.TextFilter));
                    break;
            }
        }

        if (filters.StateFilter is not null)
        {
            categories = categories.Where(x => x.State.Equals(filters.StateFilter));
        }

        if (!string.IsNullOrEmpty(filters.StartDate) && !string.IsNullOrEmpty(filters.EndDate))
        {
            var startDate = Convert.ToDateTime(filters.StartDate);
            var endDate = Convert.ToDateTime(filters.EndDate).AddDays(1);

            categories = categories.Where(x => x.AuditCreateDate >= startDate && x.AuditCreateDate < endDate);
        }

        if (filters.Sort is null || filters.Sort.Equals("CategoryId", StringComparison.OrdinalIgnoreCase))
        {
            filters.Sort = "Id";
        }

        response.TotalRecords = await categories.CountAsync();
        response.Items = await Ordering(filters, categories, filters.Download != true).ToListAsync();

        return response;
    }
}