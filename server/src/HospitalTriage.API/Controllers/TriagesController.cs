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
public class TriagesController : ControllerBase
{
    private readonly ITriageService _service;

    public TriagesController(ITriageService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Register([FromBody] RegisterTriageRequest request)
    {
        try
        {
            var triage = MapRegisterTriageRequest(request);

            var result = await _service.Register(triage);
            var response = MapTriage(result);

            return Ok(new DataResponse<TriageResponse>(1, response));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new ApiErrorResponse(StatusCodes.Status400BadRequest, ex.Message));
        }
    }

    [HttpGet("latest")]
    public async Task<IActionResult> GetLatest()
    {
        var result = await _service.GetLatest();
        if (result is null)
        {
            return Ok(new DataResponse<IReadOnlyList<TriageResponse>>(0, null));
        }

        var response = MapTriage(result);

        return Ok(new DataResponse<TriageResponse>(1, response));
    }

    [HttpGet("attendance/{attendanceId:int}")]
    public async Task<IActionResult> GetByAttendanceId(int attendanceId)
    {
        var result = await _service.GetByAttendanceId(attendanceId);
        if (result is null)
        {
            return Ok(new DataResponse<IReadOnlyList<TriageResponse>>(0, null));
        }

        var response = MapTriage(result);

        return Ok(new DataResponse<TriageResponse>(1, response));
    }

    private static Triage MapRegisterTriageRequest(RegisterTriageRequest request)
    {
        return new Triage
        {
            AttendanceId = request.AttendanceId,
            Symptoms = request.Symptoms,
            BloodPressure = request.BloodPressure,
            Weight = request.Weight,
            Height = request.Height,
            Specialty = request.Specialty
        };
    }

    private static TriageResponse MapTriage(Triage triage)
    {
        return new TriageResponse
        {
            Id = triage.Id,
            AttendanceId = triage.AttendanceId,
            Symptoms = triage.Symptoms,
            BloodPressure = triage.BloodPressure,
            Weight = triage.Weight,
            Height = triage.Height,
            Specialty = triage.Specialty
        };
    }
}