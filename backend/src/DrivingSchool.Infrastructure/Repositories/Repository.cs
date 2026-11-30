using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Domain.Common;
using DrivingSchool.Infrastructure.Persistence;

namespace DrivingSchool.Infrastructure.Repositories;

/// <summary>Generic EF Core repository implementation.</summary>
public class Repository<T>(AppDbContext db) : IRepository<T> where T : BaseEntity
{
    public async Task<T?> GetByIdAsync(Guid id, CancellationToken ct = default) => await db.Set<T>().FindAsync([id], ct);
    public async Task AddAsync(T entity, CancellationToken ct = default) => await db.Set<T>().AddAsync(entity, ct);
    public void Update(T entity) => db.Set<T>().Update(entity);
    public void Remove(T entity) => db.Set<T>().Remove(entity);
    public IQueryable<T> Query() => db.Set<T>();
}
