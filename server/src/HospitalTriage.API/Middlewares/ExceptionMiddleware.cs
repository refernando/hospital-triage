using System.Text.Json;
using HospitalTriage.API.Responses;

namespace HospitalTriage.API.Middlewares;

public class ExceptionMiddleware
{
    private readonly RequestDelegate _next;
    private readonly IWebHostEnvironment _environment;

    public ExceptionMiddleware(RequestDelegate next, IWebHostEnvironment environment)
    {
        _next = next;
        _environment = environment;
    }

    public async Task Invoke(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            context.Response.StatusCode = StatusCodes.Status500InternalServerError;
            context.Response.ContentType = "application/json";

            var response = new ApiErrorResponse(
                StatusCodes.Status500InternalServerError,
                "An unexpected error occurred.",
                _environment.IsDevelopment() ? ex.StackTrace : null
            );

            await context.Response.WriteAsync(JsonSerializer.Serialize(response));
        }
    }
}
