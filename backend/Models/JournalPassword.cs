using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public class JournalPassword
    {
        public int JournalPasswordID { get; set; } = 0;

        [Column(TypeName = "char(94)")]
        [StringLength(94)]
        public string PasswordHash { get; set; } = string.Empty;

        // Navigation properties
        public int JournalID { get; set; }
        public Journal Journal { get; set; }
    }
}
