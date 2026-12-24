using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using POS.Domain.Entities;

namespace POS.Infrastructure.Persistences.Contexts.Configurations;

public class PurcharseDetailConfiguration : IEntityTypeConfiguration<PurcharseDetail>
{
    public void Configure(EntityTypeBuilder<PurcharseDetail> builder)
    {
        builder.HasKey(e => e.PurcharseDetailId).HasName("PK__Purchars__7353248B4F906BE3");

        builder.Property(e => e.Price).HasColumnType("decimal(18, 2)");

        builder.HasOne(d => d.Product).WithMany(p => p.PurcharseDetails)
            .HasForeignKey(d => d.ProductId)
            .HasConstraintName("FK__Purcharse__Produ__797309D9");

        builder.HasOne(d => d.Purcharse).WithMany(p => p.PurcharseDetails)
            .HasForeignKey(d => d.PurcharseId)
            .HasConstraintName("FK__Purcharse__Purch__7A672E12");
    }
}
