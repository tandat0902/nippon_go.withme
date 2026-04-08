using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NipponGo.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "nip_Level",
                columns: table => new
                {
                    level_id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    level_name = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_nip_Level", x => x.level_id);
                });

            migrationBuilder.CreateTable(
                name: "nip_User",
                columns: table => new
                {
                    user_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    username = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    email = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    password_hash = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    role = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    date_created = table.Column<DateTime>(type: "datetime2", nullable: false),
                    date_changed = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_nip_User", x => x.user_id);
                });

            migrationBuilder.CreateTable(
                name: "nip_Lesson",
                columns: table => new
                {
                    lesson_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    level_id = table.Column<int>(type: "int", nullable: false),
                    title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    summary = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    order_index = table.Column<int>(type: "int", nullable: false),
                    is_premium = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_nip_Lesson", x => x.lesson_id);
                    table.ForeignKey(
                        name: "FK_nip_Lesson_nip_Level_level_id",
                        column: x => x.level_id,
                        principalTable: "nip_Level",
                        principalColumn: "level_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "nip_Vocabulary",
                columns: table => new
                {
                    vocab_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    lesson_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    kanji = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    hiragana = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    meaning_vi = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    audio_path = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    example_ja = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    example_vi = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_nip_Vocabulary", x => x.vocab_id);
                    table.ForeignKey(
                        name: "FK_nip_Vocabulary_nip_Lesson_lesson_id",
                        column: x => x.lesson_id,
                        principalTable: "nip_Lesson",
                        principalColumn: "lesson_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "nip_SpacedRepetition",
                columns: table => new
                {
                    user_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    vocab_id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    interval_days = table.Column<int>(type: "int", nullable: false),
                    ease_factor = table.Column<double>(type: "float", nullable: false),
                    next_review = table.Column<DateTime>(type: "datetime2", nullable: false),
                    repetition_count = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_nip_SpacedRepetition", x => new { x.user_id, x.vocab_id });
                    table.ForeignKey(
                        name: "FK_nip_SpacedRepetition_nip_User_user_id",
                        column: x => x.user_id,
                        principalTable: "nip_User",
                        principalColumn: "user_id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_nip_SpacedRepetition_nip_Vocabulary_vocab_id",
                        column: x => x.vocab_id,
                        principalTable: "nip_Vocabulary",
                        principalColumn: "vocab_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_nip_Lesson_level_id",
                table: "nip_Lesson",
                column: "level_id");

            migrationBuilder.CreateIndex(
                name: "IX_nip_SpacedRepetition_vocab_id",
                table: "nip_SpacedRepetition",
                column: "vocab_id");

            migrationBuilder.CreateIndex(
                name: "IX_nip_Vocabulary_lesson_id",
                table: "nip_Vocabulary",
                column: "lesson_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "nip_SpacedRepetition");

            migrationBuilder.DropTable(
                name: "nip_User");

            migrationBuilder.DropTable(
                name: "nip_Vocabulary");

            migrationBuilder.DropTable(
                name: "nip_Lesson");

            migrationBuilder.DropTable(
                name: "nip_Level");
        }
    }
}
