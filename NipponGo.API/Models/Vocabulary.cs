// (c) 2026 NipponGo Co.,Ltd.

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NipponGo.API.Models
{
	[Table("nip_Vocabulary")]
	public class Vocabulary
	{
		[Key]
		[Column("vocab_id")]
		public Guid VocabId { get; set; } = Guid.NewGuid();

		[Column("lesson_id")]
		public Guid LessonId { get; set; }

		[StringLength(50)]
		[Column("kanji")]
		public string? Kanji { get; set; }

		[Required]
		[StringLength(100)]
		[Column("hiragana")]
		public string Hiragana { get; set; } = string.Empty;

		[Required]
		[StringLength(500)]
		[Column("meaning_vi")]
		public string MeaningVi { get; set; } = string.Empty;

		[StringLength(255)]
		[Column("audio_path")]
		public string? AudioPath { get; set; }

		[Column("example_ja")]
		public string? ExampleJa { get; set; }

		[Column("example_vi")]
		public string? ExampleVi { get; set; }

		[ForeignKey("LessonId")]
		public virtual Lesson? Lesson { get; set; }
	}
}
