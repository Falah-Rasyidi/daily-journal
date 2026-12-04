namespace backend.Dtos
{
    public class JournalPageDto
    {
        public string JournalPageID { get; set; } = string.Empty;

        public string Title { get; set; } = string.Empty;

        public DateTime Date { get; set; } = DateTime.Now;

        public string Body { get; set; } = string.Empty;
    }
}
