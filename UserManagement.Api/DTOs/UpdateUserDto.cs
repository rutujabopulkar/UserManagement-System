
using System.ComponentModel.DataAnnotations;

namespace UserManagement.Api.DTOs
{
    public class UpdateUserDto
    {
        [Required]
        [MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [MaxLength(15)]
        public string? PhoneNumber { get; set; }

        [Required]
        public string Role { get; set; } = "User";

        [Required]
        public string Status { get; set; } = "Active";
    }
}
