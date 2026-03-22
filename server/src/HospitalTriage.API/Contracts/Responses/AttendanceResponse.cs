using HospitalTriage.Domain.Enumerators;

namespace HospitalTriage.API.Contracts.Responses;

public class AttendanceResponse
{
    public int Id { get; set; }
    public int SequentialNumber { get; set; }
    public int PatientId { get; set; }
    public DateTime ArrivalDateTime { get; set; }
    public AttendanceStatus Status { get; set; }
    public PatientResponse? Patient { get; set; }
}
