// Course package API calls (pricing page).
import { apiGet } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { CoursePackage } from "@/types";

export const getCoursePackages = (locale: string) => apiGet<CoursePackage[]>(endpoints.coursePackages(locale));
