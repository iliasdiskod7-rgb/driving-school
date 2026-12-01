// Student-portal calls. Reads used by server components go through lib/api/server (serverApiGet);
// these are the browser-side calls (slots lookup and mutations).
import { apiGet, apiPost, apiPut } from "@/lib/api/client";
import type { Appointment, AvailableSlot, StudentProfile } from "@/types";

export const me = {
  overview: (locale: string) => `/api/me/overview?locale=${locale}`,
  progress: (locale: string) => `/api/me/progress?locale=${locale}`,
  appointments: "/api/me/appointments",
  payments: "/api/me/payments",
  profile: "/api/me/profile",
} as const;

export const getSlots = (date: string) => apiGet<AvailableSlot[]>(`/api/me/appointments/slots?date=${date}`);
export const bookAppointment = (startsAt: string, instructorId: string) => apiPost<Appointment>("/api/me/appointments", { startsAt, instructorId });
export const cancelAppointment = (id: string, reason?: string) => apiPost(`/api/me/appointments/${id}/cancel`, { reason });
export const updateProfile = (body: Omit<StudentProfile, "email">) => apiPut<StudentProfile>("/api/me/profile", body);
