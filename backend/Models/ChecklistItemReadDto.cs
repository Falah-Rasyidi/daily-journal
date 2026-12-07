namespace backend.Models
{
    public class ChecklistItemReadDto
    {
        public int JournalPageID { get; set; }
        public int ChecklistItemID { get; set; }
        public bool Checked { get; set; }
        public string Text { get; set; }
    }
}
