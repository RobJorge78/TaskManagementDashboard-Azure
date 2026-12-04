using Microsoft.EntityFrameworkCore;

namespace backend.Data
{
    public class SqlServerDbContext : AppDbContext
    {
        public SqlServerDbContext(
            DbContextOptions<SqlServerDbContext> options)
            : base(options)
        {
        }
    }
}