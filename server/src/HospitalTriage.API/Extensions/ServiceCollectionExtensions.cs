using HospitalTriage.Application.Interfaces;
using HospitalTriage.Application.Services;
using HospitalTriage.Domain.Interfaces;
using HospitalTriage.Infrastructure.Data.Repositories;

namespace HospitalTriage.API.Extensions;

public static class ServiceCollectionExtensions
{
    public static void AddHospitalTriageServices(this IServiceCollection services)
    {
        services.AddScoped<IPatientService, PatientService>();
        services.AddScoped<IAttendanceService, AttendanceService>();
        services.AddScoped<ITriageService, TriageService>();

        services.AddScoped<IPatientRepository, PatientRepository>();
        services.AddScoped<IAttendanceRepository, AttendanceRepository>();
        services.AddScoped<ITriageRepository, TriageRepository>();
    }
}
