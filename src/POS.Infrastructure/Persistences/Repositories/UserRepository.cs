using Microsoft.EntityFrameworkCore;
using POS.Domain.Entities;
using POS.Infrastructure.Persistences.Contexts;
using POS.Infrastructure.Persistences.Interfaces;

namespace POS.Infrastructure.Persistences.Repositories;

public class UserRepository : GenericRepository<User>, IUserRepository
{
    public UserRepository(POSContext context) : base(context)
    {
    }

    public async Task<User?> AccountByUserName(string userName)
    {
        return await GetEntityQuery(x => x.AuditDeleteUser == null && x.AuditDeleteDate == null)
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.UserName == userName);
    }
}