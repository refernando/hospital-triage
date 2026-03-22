using HospitalTriage.Domain.Enumerators;

namespace HospitalTriage.Domain.Entities;

public class Attendance : BaseEntity
{
    public int SequentialNumber { get; set; }
    public int PatientId { get; set; }
    public DateTime ArrivalDateTime { get; set; }
    public AttendanceStatus Status { get; set; }

    public Patient Patient { get; set; } = null!;
}