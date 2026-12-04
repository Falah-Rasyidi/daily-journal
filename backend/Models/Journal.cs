namespace backend.Models
{
    public class Journal
    {
        public int JournalID { get; set; }

        // Navigation properties
        public int UserID { get; set; }
        public User User { get; set; }
        public JournalPage[] JournalPages { get; set; } = [];
        public JournalPassword? JournalPassword { get; set; }
    }
}
