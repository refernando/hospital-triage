using HospitalTriage.Application.Interfaces;
using HospitalTriage.Application.Responses;
using HospitalTriage.API.Contracts.Requests;
using HospitalTriage.API.Contracts.Responses;
using HospitalTriage.API.Responses;
using HospitalTriage.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace HospitalTriage.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AttendancesController : ControllerBase
{
    private readonly IAttendanceService _service;

    public AttendancesController(IAttendanceService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Generate([FromBody] GenerateAttendanceRequest request)
    {
        try
        {
            var attendance = await _service.Generate(request.PatientId);
            var response = MapAttendance(attendance);
            return Ok(new DataResponse<AttendanceResponse>(1, response));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new ApiErrorResponse(StatusCodes.Status400BadRequest, ex.Message));
        }
    }

    [HttpGet]
    public async Task<IActionResult> ListAll()
    {
        var attendances = await _service.ListAll();
        var response = attendances.Select(MapAttendance).ToList();
        return Ok(new DataResponse<IReadOnlyList<AttendanceResponse>>(response.Count, response));
    }

    [HttpGet("queue")]
    public async Task<IActionResult> ListWaitingQueue()
    {
        var queue = await _service.ListWaitingQueue();
        var response = queue.Select(MapAttendance).ToList();
        return Ok(new DataResponse<IReadOnlyList<AttendanceResponse>>(response.Count, response));
    }

    [HttpGet("waiting-triage")]
    public async Task<IActionResult> ListWaitingForTriage()
    {
        var queue = await _service.ListWaitingForTriage();
        var response = queue.Select(MapAttendance).ToList();
        return Ok(new DataResponse<IReadOnlyList<AttendanceResponse>>(response.Count, response));
    }

    [HttpPost("next")]
    public async Task<IActionResult> CallNextFromQueue()
    {
        var next = await _service.CallNextFromQueue();
        if (next is null)
        {
            return Ok(new DataResponse<IReadOnlyList<AttendanceResponse>>(0, null));
        }

        var response = MapAttendance(next);
        return Ok(new DataResponse<AttendanceResponse>(1, response));
    }

    [HttpGet("current")]
    public async Task<IActionResult> GetCurrentInAttendance()
    {
        var current = await _service.GetCurrentInAttendance();
        if (current is null)
        {
            return Ok(new DataResponse<IReadOnlyList<AttendanceResponse>>(0, null));
        }

        var response = MapAttendance(current);
        return Ok(new DataResponse<AttendanceResponse>(1, response));
    }

    [HttpPatch("{id}/complete")]
    public async Task<IActionResult> Complete(int id)
    {
        try
        {
            var attendance = await _service.CompleteAttendance(id);
            var response = MapAttendance(attendance);
            return Ok(new DataResponse<AttendanceResponse>(1, response));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new ApiErrorResponse(StatusCodes.Status400BadRequest, ex.Message));
        }
    }

    [HttpPatch("{id}/cancel")]
    public async Task<IActionResult> Cancel(int id)
    {
        try
        {
            var attendance = await _service.CancelAttendance(id);
            var response = MapAttendance(attendance);
            return Ok(new DataResponse<AttendanceResponse>(1, response));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new ApiErrorResponse(StatusCodes.Status400BadRequest, ex.Message));
        }
    }

    [HttpGet("latest")]
    public async Task<IActionResult> GetLatest()
    {
        var attendance = await _service.GetLatest();
        if (attendance is null)
        {
            return Ok(new DataResponse<IReadOnlyList<AttendanceResponse>>(0, null));
        }

        var response = MapAttendance(attendance);
        return Ok(new DataResponse<AttendanceResponse>(1, response));
    }

    private static AttendanceResponse MapAttendance(Attendance attendance)
    {
        return new AttendanceResponse
        {
            Id = attendance.Id,
            SequentialNumber = attendance.SequentialNumber,
            PatientId = attendance.PatientId,
            ArrivalDateTime = attendance.ArrivalDateTime,
            Status = attendance.Status,
            Patient = attendance.Patient is null
                ? null
                : new PatientResponse
                {
                    Id = attendance.Patient.Id,
                    Name = attendance.Patient.Name,
                    Phone = attendance.Patient.Phone,
                    Gender = attendance.Patient.Gender,
                    Email = attendance.Patient.Email
                }
        };
    }
}