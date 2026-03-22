using HospitalTriage.Domain.Enumerators;

namespace HospitalTriage.Domain.Entities;

public class Triage : BaseEntity
{
    public int AttendanceId { get; set; }
    public string Symptoms { get; set; } = string.Empty;
    public string BloodPressure { get; set; } = string.Empty;
    public decimal Weight { get; set; }
    public decimal Height { get; set; }
    public MedicalSpecialty Specialty { get; set; }

    public Attendance Attendance { get; set; } = null!;
}