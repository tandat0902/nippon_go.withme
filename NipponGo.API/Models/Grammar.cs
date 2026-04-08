// (c) 2026 NipponGo Co.,Ltd.

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NipponGo.API.Models
{
	[Table("nip_Grammar")]
	public class Grammar
	{
		[Key]
		[Column("grammar_id")]
		public Guid GrammarId { get; set; } = Guid.NewGuid();

		[Column("lesson_id")]
		public Guid LessonId { get; set; }

		[Required]
		[StringLength(200)]
		[Column("title")]
		public string Title { get; set; } = string.Empty;

		[Required]
		[Column("structure")]
		public string Structure { get; set; } = string.Empty;

		[Required]
		[Column("explanation")]
		public string Explanation { get; set; } = string.Empty;

		[Column("note")]
		public string? Note { get; set; }

		[ForeignKey("LessonId")]
		public virtual Lesson? Lesson { get; set; }
	}
}