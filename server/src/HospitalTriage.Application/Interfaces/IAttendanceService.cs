using HospitalTriage.Domain.Entities;

namespace HospitalTriage.Application.Interfaces;

public interface IAttendanceService
{
    Task<Attendance> Generate(int patientId);
    Task<IReadOnlyList<Attendance>> ListAll();
    Task<IReadOnlyList<Attendance>> ListWaitingQueue();
    Task<IReadOnlyList<Attendance>> ListWaitingForTriage();
    Task<Attendance?> GetCurrentInAttendance();
    Task<Attendance?> CallNextFromQueue();
    Task<Attendance> CompleteAttendance(int attendanceId);
    Task<Attendance> CancelAttendance(int attendanceId);
    Task<Attendance?> GetLatest();
}