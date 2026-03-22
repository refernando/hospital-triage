using HospitalTriage.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace HospitalTriage.Infrastructure.Data;

public class HospitalTriageDbContext : DbContext
{
    public HospitalTriageDbContext(DbContextOptions<HospitalTriageDbContext> options) : base(options) {}

    public DbSet<Patient> Patients { get; set; }
    public DbSet<Attendance> Attendances { get; set; }
    public DbSet<Triage> Triages { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Attendance>()
            .HasIndex(x => x.SequentialNumber)
            .IsUnique();

    }
}