using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Journal
    {
        public int JournalID { get; set; }

        public string JournalName { get; set; }

        public int Year { get; set; }

        // Navigation properties
        public int UserID { get; set; }
        public User User { get; set; }
        public List<JournalPage> JournalPages { get; set; } = [];
        public JournalPassword? JournalPassword { get; set; }
    }
}
