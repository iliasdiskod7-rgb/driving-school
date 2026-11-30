using FluentValidation;

namespace DrivingSchool.Application.Features.Vehicles;

/// <summary>Plate format, year range.</summary>
public sealed class UpsertVehicleRequestValidator : AbstractValidator<UpsertVehicleRequest>
{
    public UpsertVehicleRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}
