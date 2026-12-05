using backend.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add API controller support.
builder.Services.AddControllers();

// Read the Azure SQL connection string.
var sqlServerConnection = builder.Configuration
    .GetConnectionString("AzureSql");

// Configure the appropriate database context.
if (!string.IsNullOrWhiteSpace(sqlServerConnection))
{
    // Use Azure SQL for cloud deployment.
    builder.Services.AddDbContext<AppDbContext, SqlServerDbContext>(
        options => options.UseSqlServer(sqlServerConnection));
}
else
{
    // Use SQLite for local development.
    builder.Services.AddDbContext<AppDbContext>(
        options => options.UseSqlite("Data Source=tasks.db"));
}

// Allow our React frontends to access the API.
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactFrontend", policy =>
    {
        policy.WithOrigins(
            "http://localhost:5173",
            "https://victorious-river-052f4950f.6.azurestaticapps.net"
        )
        .AllowAnyHeader()
        .AllowAnyMethod();
    });
});

// Add API documentation support.
builder.Services.AddOpenApi();

var app = builder.Build();

// Enable API documentation in development.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// Redirect HTTPS requests when configured.
app.UseHttpsRedirection();

// Enable CORS for React.
app.UseCors("ReactFrontend");

// Enable controller routes.
app.MapControllers();

// Start the backend.
app.Run();