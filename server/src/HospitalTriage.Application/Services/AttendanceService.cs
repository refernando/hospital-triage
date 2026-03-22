using HospitalTriage.Application.Interfaces;
using HospitalTriage.Domain.Entities;
using HospitalTriage.Domain.Enumerators;
using HospitalTriage.Domain.Interfaces;

namespace HospitalTriage.Application.Services;

public class AttendanceService : IAttendanceService
{
    private readonly IPatientRepository _patientRepository;
    private readonly IAttendanceRepository _attendanceRepository;

    public AttendanceService(
        IPatientRepository patientRepository,
        IAttendanceRepository attendanceRepository
    )
    {
        _patientRepository = patientRepository;
        _attendanceRepository = attendanceRepository;
    }

    public async Task<Attendance> Generate(int patientId)
    {
        var patient = await _patientRepository.GetById(patientId);
        if (patient is null)
        {
            throw new InvalidOperationException("Paciente não encontrado para gerar atendimento.");
        }

        return await _attendanceRepository.CreateSequentialAttendance(patientId);
    }

    public async Task<IReadOnlyList<Attendance>> ListAll()
    {
        return await _attendanceRepository.ListAll();
    }

    public async Task<IReadOnlyList<Attendance>> ListWaitingQueue()
    {
        return await _attendanceRepository.ListWaitingQueue();
    }

    public async Task<IReadOnlyList<Attendance>> ListWaitingForTriage()
    {
        return await _attendanceRepository.ListWaitingForTriage();
    }

    public async Task<Attendance?> GetCurrentInAttendance()
    {
        return await _attendanceRepository.GetCurrentInAttendance();
    }

    public async Task<Attendance?> CallNextFromQueue()
    {
        return await _attendanceRepository.CallNextFromQueue();
    }

    public async Task<Attendance> CompleteAttendance(int attendanceId)
    {
        var attendance = await _attendanceRepository.GetById(attendanceId);
        if (attendance is null)
        {
            throw new InvalidOperationException("Atendimento não encontrado.");
        }

        if (attendance.Status != AttendanceStatus.InAttendance)
        {
            throw new InvalidOperationException("Apenas atendimentos em andamento podem ser concluídos.");
        }

        attendance.Status = AttendanceStatus.Completed;
        await _attendanceRepository.Update(attendance);

        return attendance;
    }

    public async Task<Attendance> CancelAttendance(int attendanceId)
    {
        var attendance = await _attendanceRepository.GetById(attendanceId);
        if (attendance is null)
        {
            throw new InvalidOperationException("Atendimento não encontrado.");
        }

        if (
            attendance.Status == AttendanceStatus.Completed
            || attendance.Status == AttendanceStatus.Cancelled
        )
        {
            throw new InvalidOperationException("Atendimentos concluídos ou cancelados não podem ser cancelados.");
        }

        attendance.Status = AttendanceStatus.Cancelled;
        await _attendanceRepository.Update(attendance);

        return attendance;
    }

    public async Task<Attendance?> GetLatest()
    {
        return await _attendanceRepository.GetLatest();
    }
}