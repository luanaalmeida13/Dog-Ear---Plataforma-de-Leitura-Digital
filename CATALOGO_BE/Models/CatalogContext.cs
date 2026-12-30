using Microsoft.EntityFrameworkCore;
namespace CATALOGO_BE.Models;

public class CatalogContext : DbContext
{
    public CatalogContext(DbContextOptions<CatalogContext> options) : base(options)
    {}
    public DbSet<Publisher> Publishers { get; set; } = null!;
    public DbSet<Curator> Curators { get; set; } = null!;
    public DbSet<Publication> Publications { get; set; } = null!;
    public DbSet<PublicationChangeRequest> PublicationChangeRequests { get; set; } = null!;
    public DbSet<PublicationType> PublicationTypes { get; set; } = null!;
    public DbSet<Genre> Genres { get; set; } = null!;
    public DbSet<Author> Authors { get; set; } = null!;
    public DbSet<SubscriptionPlan> SubscriptionPlans { get; set; } = null!;
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // no MySQL as colunas de texto com índice têm de ter tamanho máximo (senão ficam longtext, que não pode ser indexado)
        modelBuilder.Entity<Publisher>().Property(p => p.Nipc).HasMaxLength(20);
        modelBuilder.Entity<PublicationType>().Property(t => t.Designation).HasMaxLength(255);
        modelBuilder.Entity<Genre>().Property(g => g.Designation).HasMaxLength(255);
        modelBuilder.Entity<Publication>().Property(p => p.Isbn).HasMaxLength(20);
        modelBuilder.Entity<Publication>().Property(p => p.Issn).HasMaxLength(20);
        modelBuilder.Entity<SubscriptionPlan>().Property(p => p.Code).HasMaxLength(255);

        modelBuilder.Entity<Publisher>().HasIndex(p => p.Nipc).IsUnique();

        // US016 - curador: o email é único; a publicação e o pedido de alteração guardam o curador que os aprovou
        modelBuilder.Entity<Curator>().Property(c => c.Email).HasMaxLength(255);
        modelBuilder.Entity<Curator>().HasIndex(c => c.Email).IsUnique();
        modelBuilder.Entity<Publication>()
            .HasOne(p => p.ApprovedBy)
            .WithMany()
            .OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<PublicationChangeRequest>()
            .HasOne(r => r.ApprovedBy)
            .WithMany()
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<PublicationChangeRequest>()
            .HasOne(r => r.Publication)
            .WithMany()
            .HasForeignKey(r => r.PublicationId);
        modelBuilder.Entity<PublicationType>().HasIndex(t => t.Designation).IsUnique();
        modelBuilder.Entity<Genre>().HasIndex(g => g.Designation).IsUnique();

                // US010 - publicação: editora e tipo (muitos-para-um)
        modelBuilder.Entity<Publication>()
            .HasOne(p => p.Publisher)
            .WithMany()
            .OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<Publication>()
            .HasOne(p => p.PublicationType)
            .WithMany()
            .OnDelete(DeleteBehavior.Restrict);

        // US010 - publicação: autores e géneros (muitos-para-muitos)
        modelBuilder.Entity<Publication>().HasMany(p => p.Authors).WithMany();
        modelBuilder.Entity<Publication>().HasMany(p => p.Genres).WithMany();

        // US010 - o ISBN é único na plataforma; nas periódicas é única a combinação ISSN + número
        modelBuilder.Entity<Publication>().HasIndex(p => p.Isbn).IsUnique();
        modelBuilder.Entity<Publication>().HasIndex(p => new { p.Issn, p.IssueNumber }).IsUnique();

        // US004 - um plano inclui vários tipos de publicação e um tipo pode estar em vários planos
        modelBuilder.Entity<SubscriptionPlan>().HasIndex(p => p.Code).IsUnique();
        modelBuilder.Entity<SubscriptionPlan>().Property(p => p.Price).HasPrecision(10, 2);
        modelBuilder.Entity<SubscriptionPlan>()
            .HasMany(p => p.PublicationTypes)
            .WithMany();
    }

    
}

