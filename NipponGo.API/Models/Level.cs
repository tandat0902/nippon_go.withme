// (c) 2026 NipponGo Co.,Ltd.

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NipponGo.API.Models
{
	[Table("nip_Level")]
	public class Level
	{
		[Key]
		[DatabaseGenerated(DatabaseGeneratedOption.Identity)]
		[Column("level_id")]
		public int LevelId { get; set; }

		[Required]
		[StringLength(10)]
		[Column("level_name")]
		public string LevelName { get; set; } = string.Empty;

		[StringLength(255)]
		[Column("description")]
		public string? Description { get; set; }
	}
}