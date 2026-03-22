using HospitalTriage.Domain.Entities;
using HospitalTriage.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace HospitalTriage.Infrastructure.Data.Repositories;

public class TriageRepository : ITriageRepository
{
    private readonly HospitalTriageDbContext _context;

    public TriageRepository(HospitalTriageDbContext context)
    {
        _context = context;
    }

    public async Task<Triage> Create(Triage triage)
    {
        _context.Triages.Add(triage);
        await _context.SaveChangesAsync();

        return triage;
    }

    public async Task<Triage?> GetLatest()
    {
        return await _context.Triages
            .AsNoTracking()
            .OrderByDescending(x => x.Id)
            .FirstOrDefaultAsync();
    }

    public async Task<Triage?> GetByAttendanceId(int attendanceId)
    {
        return await _context.Triages
            .AsNoTracking()
            .Where(x => x.AttendanceId == attendanceId)
            .OrderByDescending(x => x.Id)
            .FirstOrDefaultAsync();
    }
}