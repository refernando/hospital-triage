using System.ComponentModel.DataAnnotations;
using HospitalTriage.Domain.Enumerators;

namespace HospitalTriage.API.Contracts.Requests;

public class CreatePatientRequest
{
    [Required]
    [MaxLength(150)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [MaxLength(20)]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [Range(1, int.MaxValue)]
    public Gender Gender { get; set; }

    [Required]
    [EmailAddress]
    [MaxLength(150)]
    public string Email { get; set; } = string.Empty;
}
