using Microsoft.AspNetCore.Authorization;
using Microsoft.OpenApi;

namespace POS.Api.Extensions;

public static class SwaggerExtensions
{
    private const string SchemeName = "Bearer";

    public static IServiceCollection AddSwaggerDocument(this IServiceCollection services)
    {
        services.AddOpenApi(options =>
        {
            // El botón Authorize
            options.AddDocumentTransformer((document, context, cancellationToken) =>
            {
                document.Info.Title = "POS API";
                document.Info.Description = "API del sistema de punto de venta.";

                document.AddComponent(SchemeName, new OpenApiSecurityScheme
                {
                    Type = SecuritySchemeType.Http,
                    Scheme = "bearer",
                    BearerFormat = "JWT",
                    Description = "Pega aquí el token, sin escribir la palabra Bearer."
                });

                return Task.CompletedTask;
            });

            // El candado, solo donde se exige el token
            options.AddOperationTransformer((operation, context, cancellationToken) =>
            {
                var metadata = context.Description.ActionDescriptor.EndpointMetadata;

                var needsToken = metadata.OfType<IAuthorizeData>().Any()
                    && !metadata.OfType<IAllowAnonymous>().Any();

                if (needsToken)
                {
                    operation.Security ??= [];
                    operation.Security.Add(new OpenApiSecurityRequirement
                    {
                        [new OpenApiSecuritySchemeReference(SchemeName, context.Document)] = []
                    });
                }

                return Task.CompletedTask;
            });
        });

        return services;
    }
}