namespace backend.Dtos
{
    public class JournalPageReadDto
    {
        public int JournalPageID { get; set; }
        public string Title { get; set; }
        public DateTime Date { get; set; }
        public string Body { get; set; }
        public int Mood { get; set; }
        public List<ChecklistItemReadDto> Checklist { get; set; }
    }
}
