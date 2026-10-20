
using backend.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add API controller support.
builder.Services.AddControllers();

// Configure SQLite database.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=tasks.db"));

// Allow our React frontend to access the API.
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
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
