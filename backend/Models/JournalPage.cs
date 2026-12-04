using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public class JournalPage
    {
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        public string JournalPageID { get; set; } = string.Empty;

        public string Title { get; set; } = string.Empty;

        public DateTime Date { get; set; } = DateTime.Now;

        public string Body { get; set; } = string.Empty;

        // Navigation properties
        public int JournalID { get; set; }
        public Journal Journal { get; set; }
        public ChecklistItem[] Checklist { get; set; } = [];
    }
}
