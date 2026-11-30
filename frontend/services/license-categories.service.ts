// Licence category API calls.
import { apiGet, apiGetOrNull } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { LicenseCategory, LicenseCategoryDetails } from "@/types";

export const getLicenseCategories = (locale: string) => apiGet<LicenseCategory[]>(endpoints.licenseCategories(locale));

export const getLicenseCategory = (slug: string, locale: string) =>
  apiGetOrNull<LicenseCategoryDetails>(endpoints.licenseCategory(slug, locale));
