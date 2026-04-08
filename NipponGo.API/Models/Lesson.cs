// (c) 2026 NipponGo Co.,Ltd.

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NipponGo.API.Models
{
	[Table("nip_Lesson")]
	public class Lesson
	{
		[Key]
		[Column("lesson_id")]
		public Guid LessonId { get; set; } = Guid.NewGuid();

		[Column("level_id")]
		public int LevelId { get; set; }

		[Required]
		[StringLength(200)]
		[Column("title")]
		public string Title { get; set; } = string.Empty;

		[Column("summary")]
		public string? Summary { get; set; }

		[Column("order_index")]
		public int OrderIndex { get; set; } = 0;

		[Column("is_premium")]
		public bool IsPremium { get; set; } = false;

		[ForeignKey("LevelId")]
		public virtual Level? Level { get; set; }
	}
}