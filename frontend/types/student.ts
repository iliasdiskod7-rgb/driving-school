// Mirrors the student-portal DTOs (DrivingSchool.Application.Features.StudentPortal / Students / Appointments / Payments).
export type AppointmentStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled" | "NoShow";

export interface EnrollmentSummary {
  id: string;
  categoryCode: string;
  categorySlug: string;
  categoryName: string;
  packageName: string;
  theoryDone: number;
  theoryTotal: number;
  practicalDone: number;
  practicalTotal: number;
  practicalBooked: number;
  enrolledAt: string;
}

export interface Appointment {
  id: string;
  startsAt: string;
  endsAt: string;
  status: AppointmentStatus;
  instructorName: string;
  vehicleName: string | null;
  meetingPoint: string | null;
  canCancel: boolean;
  cancellationReason: string | null;
}

export interface Lesson {
  id: string;
  type: "Theory" | "Practical";
  startsAt: string;
  durationMinutes: number;
  isCompleted: boolean;
  instructorName: string | null;
  topic: string | null;
  instructorNotes: string | null;
}

export interface Balance {
  total: number;
  paid: number;
  outstanding: number;
}

export interface StudentOverview {
  firstName: string;
  enrollment: EnrollmentSummary | null;
  nextAppointment: Appointment | null;
  upcomingCount: number;
  balance: Balance;
  recentLessons: Lesson[];
}

export interface StudentProgress {
  enrollment: EnrollmentSummary | null;
  lessons: Lesson[];
}

export interface AvailableSlot {
  startsAt: string;
  endsAt: string;
  instructorId: string;
  instructorName: string;
}

export interface StudentPayment {
  id: string;
  amount: number;
  paidAt: string;
  method: "Cash" | "Card" | "BankTransfer" | "Online";
  status: "Pending" | "Completed" | "Failed" | "Refunded";
  reference: string | null;
}

export interface StudentPayments {
  balance: Balance;
  payments: StudentPayment[];
}

export interface StudentProfile {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string | null;
  dateOfBirth: string | null;
  street: string | null;
  city: string | null;
  postalCode: string | null;
}
