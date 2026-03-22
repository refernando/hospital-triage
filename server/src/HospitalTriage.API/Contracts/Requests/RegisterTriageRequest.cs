using System.ComponentModel.DataAnnotations;
using HospitalTriage.Domain.Enumerators;

namespace HospitalTriage.API.Contracts.Requests;

public class RegisterTriageRequest
{
    [Range(1, int.MaxValue)]
    public int AttendanceId { get; set; }

    [Required]
    [MaxLength(500)]
    public string Symptoms { get; set; } = string.Empty;

    [Required]
    [MaxLength(30)]
    public string BloodPressure { get; set; } = string.Empty;

    [Range(0.1, 999.99)]
    public decimal Weight { get; set; }

    [Range(0.1, 3.0)]
    public decimal Height { get; set; }

    [Required]
    [Range(1, int.MaxValue)]
    public MedicalSpecialty Specialty { get; set; }
}
