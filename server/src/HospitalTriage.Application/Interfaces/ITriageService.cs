using HospitalTriage.Domain.Entities;

namespace HospitalTriage.Application.Interfaces;

public interface ITriageService
{
    Task<Triage> Register(Triage triage);
    Task<Triage?> GetLatest();
    Task<Triage?> GetByAttendanceId(int attendanceId);
}