using FluentValidation;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using POS.Application.Interfaces;
using POS.Application.Services;

namespace POS.Application.Extensions;

public static class InjectionExtensions
{
    public static IServiceCollection AddInjectionApplication(this IServiceCollection services, IConfiguration configuration)
    {
        var assembly = typeof(InjectionExtensions).Assembly;

        services.AddSingleton(configuration);
        services.AddValidatorsFromAssembly(assembly);
        services.AddAutoMapper(cfg => { }, assembly);
        services.AddScoped<ICategoryApplication, CategoryApplication>();
        services.AddScoped<IUserApplication, UserApplication>();

        return services;
    }
}