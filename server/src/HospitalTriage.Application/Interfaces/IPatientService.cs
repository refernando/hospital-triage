using HospitalTriage.Domain.Entities;

namespace HospitalTriage.Application.Interfaces;

public interface IPatientService
{
    Task<Patient> Create(Patient patient);
    Task<Patient?> GetById(int id);
    Task<IReadOnlyList<Patient>> List();
    Task<Patient?> Update(Patient patient);
    Task<Patient?> GetLatest();
}
