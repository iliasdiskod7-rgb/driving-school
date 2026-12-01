using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DrivingSchool.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class UniqueActiveAppointmentSlots : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Appointments_InstructorId_StartsAt",
                table: "Appointments");

            migrationBuilder.DropIndex(
                name: "IX_Appointments_StudentId_StartsAt",
                table: "Appointments");

            migrationBuilder.CreateIndex(
                name: "IX_Appointments_InstructorId_StartsAt",
                table: "Appointments",
                columns: new[] { "InstructorId", "StartsAt" },
                unique: true,
                filter: "[Status] <> 'Cancelled'");

            migrationBuilder.CreateIndex(
                name: "IX_Appointments_StudentId_StartsAt",
                table: "Appointments",
                columns: new[] { "StudentId", "StartsAt" },
                unique: true,
                filter: "[Status] <> 'Cancelled'");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Appointments_InstructorId_StartsAt",
                table: "Appointments");

            migrationBuilder.DropIndex(
                name: "IX_Appointments_StudentId_StartsAt",
                table: "Appointments");

            migrationBuilder.CreateIndex(
                name: "IX_Appointments_InstructorId_StartsAt",
                table: "Appointments",
                columns: new[] { "InstructorId", "StartsAt" });

            migrationBuilder.CreateIndex(
                name: "IX_Appointments_StudentId_StartsAt",
                table: "Appointments",
                columns: new[] { "StudentId", "StartsAt" });
        }
    }
}
