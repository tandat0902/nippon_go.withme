// (c) 2026 NipponGo Co.,Ltd.

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NipponGo.API.Models
{
	[Table("nip_User")]
	public class User
	{
		[Key]
		[Column("user_id")]
		public Guid UserId { get; set; } = Guid.NewGuid();

		[Required]
		[StringLength(50)]
		[Column("username")]
		public string Username { get; set; } = string.Empty;

		[Required]
		[StringLength(100)]
		[Column("email")]
		public string Email { get; set; } = string.Empty;

		[Required]
		[StringLength(255)]
		[Column("password_hash")]
		public string PasswordHash { get; set; } = string.Empty;

		[Required]
		[StringLength(20)]
		[Column("role")]
		public string Role { get; set; } = "User";

		[Column("date_created")]
		public DateTime DateCreated { get; set; } = DateTime.Now;

		[Column("date_changed")]
		public DateTime DateChanged { get; set; } = DateTime.Now;
	}
}