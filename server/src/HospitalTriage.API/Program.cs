using HospitalTriage.API.Extensions;
using HospitalTriage.API.Middlewares;
using HospitalTriage.API.Responses;
using HospitalTriage.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;
using Scalar.AspNetCore;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
});
builder.Services.Configure<ApiBehaviorOptions>(options =>
{
    options.InvalidModelStateResponseFactory = context =>
    {
        var firstError = context.ModelState
            .SelectMany(x => x.Value?.Errors ?? [])
            .Select(x => x.ErrorMessage)
            .FirstOrDefault();

        var message = string.IsNullOrWhiteSpace(firstError)
            ? "Invalid request payload."
            : firstError;

        return new BadRequestObjectResult(new ApiErrorResponse(StatusCodes.Status400BadRequest, message));
    };
});
builder.Services.AddDbContext<HospitalTriageDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"))
);
builder.Services.AddHospitalTriageServices();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseMiddleware<ExceptionMiddleware>();

app.UseHttpsRedirection();

app.MapControllers();

app.Run();
