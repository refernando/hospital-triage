using HospitalTriage.Domain.Entities;

namespace HospitalTriage.Domain.Interfaces;

public interface IPatientRepository
{
    Task<Patient> Create(Patient patient);
    Task<Patient?> GetById(int id);
    Task<IReadOnlyList<Patient>> List();
    Task<Patient?> Update(Patient patient);
    Task<Patient?> GetLatest();
}