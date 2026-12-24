using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using POS.Domain.Entities;

namespace POS.Infrastructure.Persistences.Contexts.Configurations;

public class ProductConfiguration : IEntityTypeConfiguration<Product>
{
    public void Configure(EntityTypeBuilder<Product> builder)
    {
        builder.HasKey(e => e.ProductId).HasName("PK__Products__B40CC6CD70CE909C");

        builder.Property(e => e.Name).HasMaxLength(50);
        builder.Property(e => e.SellPrice).HasColumnType("decimal(18, 2)");

        builder.HasOne(d => d.Category).WithMany(p => p.Products)
            .HasForeignKey(d => d.CategoryId)
            .OnDelete(DeleteBehavior.ClientSetNull)
            .HasConstraintName("FK__Products__Catego__75A278F5");

        builder.HasOne(d => d.Provider).WithMany(p => p.Products)
            .HasForeignKey(d => d.ProviderId)
            .OnDelete(DeleteBehavior.ClientSetNull)
            .HasConstraintName("FK__Products__Provid__76969D2E");
    }
}
