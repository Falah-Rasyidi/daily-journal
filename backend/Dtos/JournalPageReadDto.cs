using backend.Models;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Dtos
{
    public class JournalPageReadDto
    {
        public int JournalPageID { get; set; }
        public string Title { get; set; }
        public DateTime Date { get; set; }
        public string Body { get; set; }
        public List<ChecklistItemReadDto> Checklist { get; set; }
    }
}
