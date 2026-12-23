using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Journal
    {
        public int JournalID { get; set; } = 0;
        public string JournalName { get; set; } = string.Empty;
        public int Year { get; set; } = 0;

        // Navigation properties
        public int UserID { get; set; }
        public User User { get; set; }
        public List<JournalPage> JournalPages { get; set; } = [];
        public JournalPassword? JournalPassword { get; set; }
    }
}
