// (c) 2026 NipponGo Co.,Ltd.

using Microsoft.EntityFrameworkCore;
using NipponGo.API.Models;

namespace NipponGo.API.Database
{
	public class AppDbContext : DbContext
	{
		public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

		public DbSet<Vocabulary> Vocabularies { get; set; }

		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
			base.OnModelCreating(modelBuilder);

			modelBuilder.Entity<SpacedRepetition>()
				.HasKey(sr => new { sr.UserId, sr.VocabId });
		}
	}
}