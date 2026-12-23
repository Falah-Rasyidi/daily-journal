using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace backend.Migrations;

/// <inheritdoc />
public partial class _20261223011710_RedoInit : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "User",
            columns: table => new
            {
                UserID = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Username = table.Column<string>(type: "text", nullable: false),
                PasswordHash = table.Column<string>(type: "char(94)", maxLength: 94, nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_User", x => x.UserID);
            });

        migrationBuilder.CreateTable(
            name: "Journal",
            columns: table => new
            {
                JournalID = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                JournalName = table.Column<string>(type: "text", nullable: false),
                Year = table.Column<int>(type: "integer", nullable: false),
                UserID = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Journal", x => x.JournalID);
                table.ForeignKey(
                    name: "FK_Journal_User_UserID",
                    column: x => x.UserID,
                    principalTable: "User",
                    principalColumn: "UserID",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "JournalPage",
            columns: table => new
            {
                JournalPageID = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Title = table.Column<string>(type: "text", nullable: false),
                Date = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                Body = table.Column<string>(type: "text", nullable: false),
                Mood = table.Column<int>(type: "integer", nullable: false),
                JournalID = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_JournalPage", x => x.JournalPageID);
                table.ForeignKey(
                    name: "FK_JournalPage_Journal_JournalID",
                    column: x => x.JournalID,
                    principalTable: "Journal",
                    principalColumn: "JournalID",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "JournalPassword",
            columns: table => new
            {
                JournalPasswordID = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                PasswordHash = table.Column<string>(type: "char(94)", maxLength: 94, nullable: false),
                JournalID = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_JournalPassword", x => x.JournalPasswordID);
                table.ForeignKey(
                    name: "FK_JournalPassword_Journal_JournalID",
                    column: x => x.JournalID,
                    principalTable: "Journal",
                    principalColumn: "JournalID",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "ChecklistItem",
            columns: table => new
            {
                ChecklistItemID = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Checked = table.Column<bool>(type: "boolean", nullable: false),
                Text = table.Column<string>(type: "text", nullable: false),
                JournalPageID = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ChecklistItem", x => x.ChecklistItemID);
                table.ForeignKey(
                    name: "FK_ChecklistItem_JournalPage_JournalPageID",
                    column: x => x.JournalPageID,
                    principalTable: "JournalPage",
                    principalColumn: "JournalPageID",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_ChecklistItem_JournalPageID",
            table: "ChecklistItem",
            column: "JournalPageID");

        migrationBuilder.CreateIndex(
            name: "IX_Journal_UserID",
            table: "Journal",
            column: "UserID");

        migrationBuilder.CreateIndex(
            name: "IX_JournalPage_JournalID",
            table: "JournalPage",
            column: "JournalID");

        migrationBuilder.CreateIndex(
            name: "IX_JournalPassword_JournalID",
            table: "JournalPassword",
            column: "JournalID",
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "ChecklistItem");

        migrationBuilder.DropTable(
            name: "JournalPassword");

        migrationBuilder.DropTable(
            name: "JournalPage");

        migrationBuilder.DropTable(
            name: "Journal");

        migrationBuilder.DropTable(
            name: "User");
    }
}
