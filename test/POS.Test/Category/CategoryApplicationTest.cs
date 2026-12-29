using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using POS.Application.Dtos.Request;
using POS.Application.Interfaces;
using POS.Infrastructure.Persistences.Contexts;
using POS.Utilities.Static;

namespace POS.Test.Category;

[TestClass]
public class CategoryApplicationTest
{
    private static CustomWebApplicationFactory _factory = null!;
    private static IServiceScopeFactory _scopeFactory = null!;

    [ClassInitialize]
    public static void Initialize(TestContext testContext)
    {
        _factory = new CustomWebApplicationFactory();
        _scopeFactory = _factory.Services.GetRequiredService<IServiceScopeFactory>();
    }

    [ClassCleanup]
    public static void Cleanup()
    {
        _factory.Dispose();
    }

    [TestMethod]
    public async Task RegisterCategory_WhenSendingNullValuesOrEmpty_ValidationErrors()
    {
        using var scope = _scopeFactory.CreateScope();
        var application = scope.ServiceProvider.GetRequiredService<ICategoryApplication>();

        // Preparar
        var request = new CategoryRequestDto
        {
            Name = "",
            Description = "",
            State = 1
        };
        var expected = ReplyMessage.MESSAGE_VALIDATE;

        // Actuar
        var result = await application.RegisterCategory(request);

        // Comprobar
        Assert.AreEqual(expected, result.Message);
    }

    [TestMethod]
    public async Task RegisterCategory_WhenSendingCorrectValues_RegisteredSuccessfully()
    {
        using var scope = _scopeFactory.CreateScope();
        var application = scope.ServiceProvider.GetRequiredService<ICategoryApplication>();
        var context = scope.ServiceProvider.GetRequiredService<POSContext>();

        // Preparar
        var name = $"Prueba automatica {Guid.NewGuid()}";
        var request = new CategoryRequestDto
        {
            Name = name,
            Description = "Creada por una prueba",
            State = 1
        };
        var expected = ReplyMessage.MESSAGE_SAVE;

        try
        {
            // Actuar
            var result = await application.RegisterCategory(request);

            // Comprobar
            Assert.AreEqual(expected, result.Message);
        }
        finally
        {
            // Limpiar
            await context.Categories.Where(x => x.Name == name).ExecuteDeleteAsync();
        }
    }
}