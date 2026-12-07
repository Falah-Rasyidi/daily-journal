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
        public int JournalPageID { get; set; } = 0;
        public JournalPage JournalPage { get; set; }
    }
}
