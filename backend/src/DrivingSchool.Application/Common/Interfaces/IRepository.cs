namespace DrivingSchool.Application.Common.Interfaces;

/// <summary>Generic repository over aggregate roots (implemented in Infrastructure).</summary>
public interface IRepository<T> where T : DrivingSchool.Domain.Common.BaseEntity
{
    Task<T?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task AddAsync(T entity, CancellationToken ct = default);
    void Update(T entity);
    void Remove(T entity);
    IQueryable<T> Query();
}
