using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public class ChecklistItem
    {
        public int ChecklistItemID { get; set; }
        public bool Checked { get; set; } = false;
        public string Text { get; set; } = string.Empty;

        // Navigation properties
        [ForeignKey(nameof(JournalPage))]
        public string JournalPageID { get; set; } = string.Empty;
        public JournalPage JournalPage { get; set; }
    }
}
