using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public class JournalPassword
    {
        public int JournalPasswordID { get; set; }

        [Column(TypeName = "char(94)")]
        [StringLength(94)]
        public string PasswordHash { get; set; }

        // Navigation properties
        public int JournalID { get; set; }
        public Journal Journal { get; set; }
    }
}
