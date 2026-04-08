// (c) 2026 NipponGo Co.,Ltd.

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NipponGo.API.Models
{
	[Table("nip_Comment")]
	public class Comment
	{
		[Key]
		[Column("comment_id")]
		public Guid CommentId { get; set; } = Guid.NewGuid();

		[Column("user_id")]
		public Guid UserId { get; set; }

		[Column("lesson_id")]
		public Guid LessonId { get; set; }

		[Required]
		[Column("content")]
		public string Content { get; set; } = string.Empty;

		[Column("parent_id")]
		public Guid? ParentId { get; set; }

		[Column("date_created")]
		public DateTime DateCreated { get; set; } = DateTime.Now;

		[ForeignKey("UserId")]
		public virtual User? User { get; set; }

		[ForeignKey("LessonId")]
		public virtual Lesson? Lesson { get; set; }

		[ForeignKey("ParentId")]
		public virtual Comment? ParentComment { get; set; }
	}
}