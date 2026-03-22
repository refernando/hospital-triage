using System.Data;
using HospitalTriage.Domain.Entities;
using HospitalTriage.Domain.Enumerators;
using HospitalTriage.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace HospitalTriage.Infrastructure.Data.Repositories;

public class AttendanceRepository : IAttendanceRepository
{
    private readonly HospitalTriageDbContext _context;

    public AttendanceRepository(HospitalTriageDbContext context)
    {
        _context = context;
    }

    public async Task<Attendance> CreateSequentialAttendance(int patientId)
    {
        await using var transaction = await _context.Database.BeginTransactionAsync(IsolationLevel.Serializable);

        var lastNumber = await _context.Attendances
            .OrderByDescending(x => x.SequentialNumber)
            .Select(x => x.SequentialNumber)
            .FirstOrDefaultAsync();

        var attendance = new Attendance
        {
            PatientId = patientId,
            SequentialNumber = lastNumber + 1,
            ArrivalDateTime = DateTime.Now,
            Status = AttendanceStatus.WaitingForTriage
        };

        _context.Attendances.Add(attendance);
        await _context.SaveChangesAsync();

        await transaction.CommitAsync();

        return attendance;
    }

    public async Task<Attendance?> GetById(int id)
    {
        return await _context.Attendances
            .Include(x => x.Patient)
            .FirstOrDefaultAsync(x => x.Id == id);
    }

    public async Task<IReadOnlyList<Attendance>> ListAll()
    {
        return await _context.Attendances
            .AsNoTracking()
            .Include(x => x.Patient)
            .OrderByDescending(x => x.SequentialNumber)
            .ToListAsync();
    }

    public async Task<IReadOnlyList<Attendance>> ListWaitingQueue()
    {
        return await _context.Attendances
            .AsNoTracking()
            .Include(x => x.Patient)
            .Where(x => x.Status == AttendanceStatus.WaitingForAttendance)
            .OrderBy(x => x.SequentialNumber)
            .ToListAsync();
    }

    public async Task<IReadOnlyList<Attendance>> ListWaitingForTriage()
    {
        return await _context.Attendances
            .AsNoTracking()
            .Include(x => x.Patient)
            .Where(x => x.Status == AttendanceStatus.WaitingForTriage)
            .OrderBy(x => x.SequentialNumber)
            .ToListAsync();
    }

    public async Task<Attendance?> GetCurrentInAttendance()
    {
        return await _context.Attendances
            .AsNoTracking()
            .Include(x => x.Patient)
            .Where(x => x.Status == AttendanceStatus.InAttendance)
            .OrderByDescending(x => x.Id)
            .FirstOrDefaultAsync();
    }

    public async Task<Attendance?> CallNextFromQueue()
    {
        await using var transaction = await _context.Database.BeginTransactionAsync(IsolationLevel.Serializable);

        var next = await _context.Attendances
            .Include(x => x.Patient)
            .Where(x => x.Status == AttendanceStatus.WaitingForAttendance)
            .OrderBy(x => x.SequentialNumber)
            .FirstOrDefaultAsync();

        if (next is null)
        {
            await transaction.CommitAsync();
            return null;
        }

        next.Status = AttendanceStatus.InAttendance;
        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return next;
    }

    public async Task Update(Attendance attendance)
    {
        _context.Attendances.Update(attendance);
        await _context.SaveChangesAsync();
    }

    public async Task<Attendance?> GetLatest()
    {
        return await _context.Attendances
            .AsNoTracking()
            .Include(x => x.Patient)
            .OrderByDescending(x => x.Id)
            .FirstOrDefaultAsync();
    }
}