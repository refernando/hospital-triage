using HospitalTriage.Domain.Enumerators;

namespace HospitalTriage.API.Contracts.Responses;

public class PatientResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public Gender Gender { get; set; }
    public string Email { get; set; } = string.Empty;
}
