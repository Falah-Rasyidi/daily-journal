using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public class User
    {
        public int UserID { get; set; } = 0;

        public string Username { get; set; } = string.Empty;

        [Column(TypeName = "char(94)")]
        [StringLength(94)]
        public string PasswordHash { get; set; } = string.Empty;
    }
}
