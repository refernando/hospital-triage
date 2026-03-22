using HospitalTriage.Domain.Enumerators;

namespace HospitalTriage.Domain.Entities;

public class Patient : BaseEntity
{
    public required string Name { get; set; }
    public string Phone { get; set; } = string.Empty;
    public Gender Gender { get; set; }
    public string Email { get; set; } = string.Empty;
}