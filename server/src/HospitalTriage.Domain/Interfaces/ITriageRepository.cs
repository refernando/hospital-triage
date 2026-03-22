using HospitalTriage.Domain.Entities;

namespace HospitalTriage.Domain.Interfaces;

public interface ITriageRepository
{
    Task<Triage> Create(Triage triage);
    Task<Triage?> GetLatest();
    Task<Triage?> GetByAttendanceId(int attendanceId);
}