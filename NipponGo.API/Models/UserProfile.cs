// (c) 2026 NipponGo Co.,Ltd.

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NipponGo.API.Models
{
	[Table("nip_UserProfile")]
	public class UserProfile
	{
		[Key]
		[Column("user_id")]
		public Guid UserId { get; set; }

		[StringLength(100)]
		[Column("full_name")]
		public string? FullName { get; set; }

		[StringLength(255)]
		[Column("avatar_url")]
		public string? AvatarUrl { get; set; }

		[StringLength(5)]
		[Column("jlpt_goal")]
		public string? JlptGoal { get; set; } = "N5";

		[Column("bio")]
		public string? Bio { get; set; }

		[Column("last_changed")]
		public DateTime LastChanged { get; set; } = DateTime.Now;

		[ForeignKey("UserId")]
		public virtual User? User { get; set; }
	}
}