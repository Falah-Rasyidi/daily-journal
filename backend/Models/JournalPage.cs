using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class JournalPage
    {
        public int JournalPageID { get; set; } = 0;

        public string Title { get; set; } = string.Empty;

        public DateTime Date { get; set; } = DateTime.Now;

        public string Body { get; set; } = string.Empty;

        [Range(0, 5)]
        public int Mood { get; set; } = 0;

        // Navigation properties
        public int JournalID { get; set; }
        public Journal Journal { get; set; }
        public List<ChecklistItem> Checklist { get; set; } = [];
    }
}
