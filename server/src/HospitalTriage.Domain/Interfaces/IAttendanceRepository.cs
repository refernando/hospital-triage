using HospitalTriage.Domain.Entities;

namespace HospitalTriage.Domain.Interfaces;

public interface IAttendanceRepository
{
    Task<Attendance> CreateSequentialAttendance(int patientId);
    Task<Attendance?> GetById(int id);
    Task<IReadOnlyList<Attendance>> ListAll();
    Task<IReadOnlyList<Attendance>> ListWaitingQueue();
    Task<IReadOnlyList<Attendance>> ListWaitingForTriage();
    Task<Attendance?> GetCurrentInAttendance();
    Task<Attendance?> CallNextFromQueue();
    Task<Attendance?> GetLatest();
    Task Update(Attendance attendance);
}