using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        public DbSet<ChecklistItem> ChecklistItem { get; set; }
        public DbSet<Journal> Journal { get; set; }
        public DbSet<JournalPage> JournalPage { get; set; }
        public DbSet<JournalPassword> JournalPassword { get; set; }
        public DbSet<User> User { get; set; }
    }
}
