var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/health", () => new { status = "healthy", service = "notification-service" });

// The critical line: bind to ALL interfaces on port 8080
app.Urls.Add("http://0.0.0.0:8080");

app.Run();