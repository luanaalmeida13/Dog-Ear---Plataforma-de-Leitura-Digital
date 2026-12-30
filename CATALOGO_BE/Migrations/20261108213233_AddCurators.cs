using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CATALOGO_BE.Migrations
{
    /// <inheritdoc />
    public partial class AddCurators : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ApprovedBy",
                table: "Publications");

            migrationBuilder.DropColumn(
                name: "ApprovedBy",
                table: "PublicationChangeRequests");

            migrationBuilder.AddColumn<long>(
                name: "ApprovedByCuratorId",
                table: "Publications",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<long>(
                name: "ApprovedByCuratorId",
                table: "PublicationChangeRequests",
                type: "bigint",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Curators",
                columns: table => new
                {
                    CuratorId = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    Name = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Email = table.Column<string>(type: "varchar(255)", maxLength: 255, nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Curators", x => x.CuratorId);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateIndex(
                name: "IX_Publications_ApprovedByCuratorId",
                table: "Publications",
                column: "ApprovedByCuratorId");

            migrationBuilder.CreateIndex(
                name: "IX_PublicationChangeRequests_ApprovedByCuratorId",
                table: "PublicationChangeRequests",
                column: "ApprovedByCuratorId");

            migrationBuilder.CreateIndex(
                name: "IX_Curators_Email",
                table: "Curators",
                column: "Email",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_PublicationChangeRequests_Curators_ApprovedByCuratorId",
                table: "PublicationChangeRequests",
                column: "ApprovedByCuratorId",
                principalTable: "Curators",
                principalColumn: "CuratorId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Publications_Curators_ApprovedByCuratorId",
                table: "Publications",
                column: "ApprovedByCuratorId",
                principalTable: "Curators",
                principalColumn: "CuratorId",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PublicationChangeRequests_Curators_ApprovedByCuratorId",
                table: "PublicationChangeRequests");

            migrationBuilder.DropForeignKey(
                name: "FK_Publications_Curators_ApprovedByCuratorId",
                table: "Publications");

            migrationBuilder.DropTable(
                name: "Curators");

            migrationBuilder.DropIndex(
                name: "IX_Publications_ApprovedByCuratorId",
                table: "Publications");

            migrationBuilder.DropIndex(
                name: "IX_PublicationChangeRequests_ApprovedByCuratorId",
                table: "PublicationChangeRequests");

            migrationBuilder.DropColumn(
                name: "ApprovedByCuratorId",
                table: "Publications");

            migrationBuilder.DropColumn(
                name: "ApprovedByCuratorId",
                table: "PublicationChangeRequests");

            migrationBuilder.AddColumn<string>(
                name: "ApprovedBy",
                table: "Publications",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "ApprovedBy",
                table: "PublicationChangeRequests",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");
        }
    }
}
