using HospitalTriage.Application.Interfaces;
using HospitalTriage.Domain.Entities;
using HospitalTriage.Domain.Enumerators;
using HospitalTriage.Domain.Interfaces;
using System.Text.RegularExpressions;

namespace HospitalTriage.Application.Services;

public class PatientService : IPatientService
{
    private static readonly Regex EmailRegex = new(@"^[^\s@]+@[^\s@]+\.[^\s@]+$", RegexOptions.Compiled);
    private readonly IPatientRepository _repository;

    public PatientService(IPatientRepository repository)
    {
        _repository = repository;
    }

    public async Task<Patient> Create(Patient patient)
    {
        await ValidatePatient(patient);

        return await _repository.Create(patient);
    }

    public async Task<Patient?> GetById(int id)
    {
        return await _repository.GetById(id);
    }

    public async Task<IReadOnlyList<Patient>> List()
    {
        return await _repository.List();
    }

    public async Task<Patient?> Update(Patient patient)
    {
        await ValidatePatient(patient);
        return await _repository.Update(patient);
    }

    public async Task<Patient?> GetLatest()
    {
        return await _repository.GetLatest();
    }

    private async Task ValidatePatient(Patient patient)
    {
        patient.Name = (patient.Name ?? string.Empty).Trim();
        patient.Email = (patient.Email ?? string.Empty).Trim().ToLowerInvariant();
        patient.Phone = (patient.Phone ?? string.Empty).Trim();

        if (string.IsNullOrWhiteSpace(patient.Name) || patient.Name.Length < 3)
        {
            throw new InvalidOperationException("Paciente precisa ter pelo menos 3 caracteres.");
        }

        if (!Enum.IsDefined(typeof(Gender), patient.Gender))
        {
            throw new InvalidOperationException("Gênero é obrigatório.");
        }

        if (string.IsNullOrWhiteSpace(patient.Email) || !EmailRegex.IsMatch(patient.Email))
        {
            throw new InvalidOperationException("Formato de email inválido.");
        }

        var onlyDigitsPhone = new string(patient.Phone.Where(char.IsDigit).ToArray());
        if (onlyDigitsPhone.Length is < 10 or > 11)
        {
            throw new InvalidOperationException("Telefone deve ter 10 ou 11 dígitos.");
        }
    }
}