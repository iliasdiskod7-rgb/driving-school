using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Infrastructure.Persistence;

namespace DrivingSchool.Infrastructure.Repositories;

/// <summary>Wraps DbContext.SaveChangesAsync.</summary>
public sealed class UnitOfWork(AppDbContext db) : IUnitOfWork
{
    public Task<int> SaveChangesAsync(CancellationToken ct = default) => db.SaveChangesAsync(ct);
}
