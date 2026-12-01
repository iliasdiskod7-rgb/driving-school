using DrivingSchool.Application.Features.Auth;
using DrivingSchool.Application.Features.ContactMessages;
using DrivingSchool.Application.Features.CoursePackages;
using DrivingSchool.Application.Features.Faqs;
using DrivingSchool.Application.Features.LicenseCategories;
using DrivingSchool.Application.Features.StudentPortal;
using FluentValidation;
using Microsoft.Extensions.DependencyInjection;

namespace DrivingSchool.Application;

/// <summary>Registers Application-layer services (use-case services, validators).</summary>
public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddValidatorsFromAssembly(typeof(DependencyInjection).Assembly);
        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<ILicenseCategoryService, LicenseCategoryService>();
        services.AddScoped<ICoursePackageService, CoursePackageService>();
        services.AddScoped<IFaqService, FaqService>();
        services.AddScoped<IContactMessageService, ContactMessageService>();
        services.AddScoped<IStudentPortalService, StudentPortalService>();
        return services;
    }
}
