// (c) 2026 NipponGo Co.,Ltd.

using System.ComponentModel.DataAnnotations.Schema;

namespace NipponGo.API.Models
{
	[Table("nip_SpacedRepetition")]
	public class SpacedRepetition
	{
		[Column("user_id")]
		public Guid UserId { get; set; }

		[Column("vocab_id")]
		public Guid VocabId { get; set; }

		[Column("interval_days")]
		public int IntervalDays { get; set; } = 1;

		[Column("ease_factor")]
		public double EaseFactor { get; set; } = 2.5;

		[Column("next_review")]
		public DateTime NextReview { get; set; } = DateTime.Now;

		[Column("repetition_count")]
		public int RepetitionCount { get; set; } = 0;

		[ForeignKey("UserId")]
		public virtual User? User { get; set; }

		[ForeignKey("VocabId")]
		public virtual Vocabulary? Vocabulary { get; set; }
	}
}