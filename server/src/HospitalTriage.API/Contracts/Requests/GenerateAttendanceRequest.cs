using System.ComponentModel.DataAnnotations;

namespace HospitalTriage.API.Contracts.Requests;

public class GenerateAttendanceRequest
{
    [Range(1, int.MaxValue)]
    public int PatientId { get; set; }
}
