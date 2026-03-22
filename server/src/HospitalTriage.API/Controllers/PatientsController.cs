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
public class PatientsController : ControllerBase
{
    private readonly IPatientService _service;

    public PatientsController(IPatientService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreatePatientRequest request)
    {
        try
        {
            var patient = MapCreatePatientRequest(request);

            var result = await _service.Create(patient);
            var response = MapPatient(result);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, new DataResponse<PatientResponse>(1, response));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new ApiErrorResponse(StatusCodes.Status400BadRequest, ex.Message));
        }
    }

    [HttpGet]
    [Route("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var result = await _service.GetById(id);
        if (result == null)
            return Ok(new DataResponse<IReadOnlyList<PatientResponse>>(0, null));

        var response = MapPatient(result);
        return Ok(new DataResponse<PatientResponse>(1, response));
    }

    [HttpGet]
    public async Task<IActionResult> List()
    {
        var result = await _service.List();
        var response = result.Select(MapPatient).ToList();
        return Ok(new DataResponse<IReadOnlyList<PatientResponse>>(response.Count, response));
    }

    [HttpGet("latest")]
    public async Task<IActionResult> GetLatest()
    {
        var result = await _service.GetLatest();
        if (result is null)
        {
            return Ok(new DataResponse<IReadOnlyList<PatientResponse>>(0, null));
        }

        var response = MapPatient(result);
        return Ok(new DataResponse<PatientResponse>(1, response));
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdatePatientRequest request)
    {
        try
        {
            var patient = MapUpdatePatientRequest(id, request);

            var result = await _service.Update(patient);
            if (result is null)
            {
                return Ok(new DataResponse<IReadOnlyList<PatientResponse>>(0, null));
            }

            var response = MapPatient(result);
            return Ok(new DataResponse<PatientResponse>(1, response));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new ApiErrorResponse(StatusCodes.Status400BadRequest, ex.Message));
        }
    }

    private static PatientResponse MapPatient(Patient patient)
    {
        return new PatientResponse
        {
            Id = patient.Id,
            Name = patient.Name,
            Phone = patient.Phone,
            Gender = patient.Gender,
            Email = patient.Email
        };
    }

    private static Patient MapCreatePatientRequest(CreatePatientRequest request)
    {
        return new Patient
        {
            Name = request.Name,
            Phone = request.Phone,
            Gender = request.Gender,
            Email = request.Email
        };
    }

    private static Patient MapUpdatePatientRequest(int id, UpdatePatientRequest request)
    {
        return new Patient
        {
            Id = id,
            Name = request.Name,
            Phone = request.Phone,
            Gender = request.Gender,
            Email = request.Email
        };
    }
}