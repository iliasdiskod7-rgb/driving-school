// FAQ API calls.
import { apiGet } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Faq } from "@/types";

export const getFaqs = (locale: string) => apiGet<Faq[]>(endpoints.faqs(locale));
