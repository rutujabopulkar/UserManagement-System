
namespace UserManagement.Api.DTOs
{
    public class UserResponseDto
    {
        public int UserId { get; set; }

        public string FullName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string? PhoneNumber { get; set; }

        public string Role { get; set; } = "User";

        public string Status { get; set; } = "Active";

        public DateTime CreatedAt { get; set; }
    }
}
