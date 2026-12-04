using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        protected AppDbContext(DbContextOptions options)
            : base(options)
        {
        }

        public DbSet<TaskItem> Tasks { get; set; } = null!;
    }
}