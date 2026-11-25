namespace ServiceRequestApi.Models;


// The structure of a service request that your application stores in the SQLite database.


public class ServiceRequest
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    // The ? indicates that this property is nullable , as it is not a required feild defined by us.
    public string? AssetTag { get; set; }

    public string Impact { get; set; } = string.Empty;

    public string Urgency { get; set; } = string.Empty;

    public string Priority { get; set; } = string.Empty;

    public DateTime? TargetDate { get; set; }

    public string Status { get; set; } = "Submitted";
}