using HospitalTriage.Application.Interfaces;
using HospitalTriage.Domain.Entities;
using HospitalTriage.Domain.Enumerators;
using HospitalTriage.Domain.Interfaces;

namespace HospitalTriage.Application.Services;

public class TriageService : ITriageService
{
    private readonly IAttendanceRepository _attendanceRepository;
    private readonly ITriageRepository _triageRepository;

    public TriageService(
        IAttendanceRepository attendanceRepository,
        ITriageRepository triageRepository
    )
    {
        _attendanceRepository = attendanceRepository;
        _triageRepository = triageRepository;
    }

    public async Task<Triage> Register(Triage triage)
    {
        var attendance = await _attendanceRepository.GetById(triage.AttendanceId);
        if (attendance is null)
        {
            throw new InvalidOperationException("Atendimento não encontrado para triagem.");
        }

        if (attendance.Status != AttendanceStatus.WaitingForTriage)
        {
            throw new InvalidOperationException("Apenas atendimentos aguardando triagem podem ser triados.");
        }

        var createdTriage = await _triageRepository.Create(triage);

        attendance.Status = AttendanceStatus.WaitingForAttendance;
        await _attendanceRepository.Update(attendance);

        return createdTriage;
    }

    public async Task<Triage?> GetLatest()
    {
        return await _triageRepository.GetLatest();
    }

    public async Task<Triage?> GetByAttendanceId(int attendanceId)
    {
        return await _triageRepository.GetByAttendanceId(attendanceId);
    }
}