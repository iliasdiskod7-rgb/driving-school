// Public form submissions (called from client components).
import { apiPost } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { CreateContactMessageRequest, CreatePreRegistrationRequest } from "@/types";

export const submitContactMessage = (body: CreateContactMessageRequest) => apiPost(endpoints.contactMessages, body);

export const submitPreRegistration = (body: CreatePreRegistrationRequest) => apiPost(endpoints.preRegistration, body);
