namespace backend.Models
{
    public class JournalPage
    {
        public int JournalPageID { get; set; } = 0;

        public string Title { get; set; } = string.Empty;

        public DateTime Date { get; set; } = DateTime.Now;

        public string Body { get; set; } = string.Empty;

        // Navigation properties
        public int JournalID { get; set; }
        public Journal Journal { get; set; }
        public List<ChecklistItem> Checklist { get; set; } = [];
    }
}
