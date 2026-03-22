using HospitalTriage.Domain.Enumerators;

namespace HospitalTriage.API.Contracts.Responses;

public class TriageResponse
{
    public int Id { get; set; }
    public int AttendanceId { get; set; }
    public string Symptoms { get; set; } = string.Empty;
    public string BloodPressure { get; set; } = string.Empty;
    public decimal Weight { get; set; }
    public decimal Height { get; set; }
    public MedicalSpecialty Specialty { get; set; }
}
