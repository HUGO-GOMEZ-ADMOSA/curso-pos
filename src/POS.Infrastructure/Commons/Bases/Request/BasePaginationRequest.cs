namespace POS.Infrastructure.Commons.Bases.Request;

public class BasePaginationRequest
{
    private const int NumMaxRecordsPage = 50;

    private int _numPage = 1;
    private int _numRecordsPage = 10;

    public int NumPage
    {
        get => _numPage;
        set => _numPage = Math.Max(value, 1);
    }

    public int NumRecordsPage
    {
        get => _numRecordsPage;
        set => _numRecordsPage = Math.Clamp(value, 1, NumMaxRecordsPage);
    }

    public int Records
    {
        get => NumRecordsPage;
        set => NumRecordsPage = value;
    }

    public string Order { get; set; } = "asc";
    public string? Sort { get; set; } = null;
}