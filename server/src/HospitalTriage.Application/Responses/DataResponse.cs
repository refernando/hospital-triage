namespace HospitalTriage.Application.Responses;

public class DataResponse<T>(int count, T data)
{
    public int Count { get; set; } = count;
    public T Data { get; set; } = data;
}
