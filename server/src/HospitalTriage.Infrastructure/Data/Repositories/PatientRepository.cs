using HospitalTriage.Domain.Entities;
using HospitalTriage.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace HospitalTriage.Infrastructure.Data.Repositories;

public class PatientRepository : IPatientRepository
{
    private readonly HospitalTriageDbContext _context;

    public PatientRepository(HospitalTriageDbContext context)
    {
        _context = context;
    }

    public async Task<Patient> Create(Patient patient)
    {
        _context.Patients.Add(patient);
        await _context.SaveChangesAsync();
        return patient;
    }

    public async Task<Patient?> GetById(int id)
    {
        return await _context.Patients.FindAsync(id);
    }

    public async Task<IReadOnlyList<Patient>> List()
    {
        return await _context.Patients
            .AsNoTracking()
            .OrderByDescending(x => x.Id)
            .ToListAsync();
    }

    public async Task<Patient?> Update(Patient patient)
    {
        var existing = await _context.Patients.FindAsync(patient.Id);
        if (existing is null)
        {
            return null;
        }

        existing.Name = patient.Name;
        existing.Phone = patient.Phone;
        existing.Gender = patient.Gender;
        existing.Email = patient.Email;

        await _context.SaveChangesAsync();
        return existing;
    }

    public async Task<Patient?> GetLatest()
    {
        return await _context.Patients
            .AsNoTracking()
            .OrderByDescending(x => x.Id)
            .FirstOrDefaultAsync();
    }
}