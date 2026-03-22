namespace HospitalTriage.Domain.Enumerators;

public enum AttendanceStatus
{
    WaitingForTriage = 1,
    WaitingForAttendance = 2,
    InAttendance = 3,
    Completed = 4,
    Cancelled = 5
}