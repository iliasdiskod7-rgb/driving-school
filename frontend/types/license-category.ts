// Mirrors DrivingSchool.Application.Features.LicenseCategories DTOs.
import type { CoursePackage } from "./course-package";

export interface LicenseCategory {
  id: string;
  code: string;
  slug: string;
  name: string;
  description: string;
  minimumAge: number;
  requiredTheoryLessons: number;
  requiredPracticalLessons: number;
  imageUrl: string | null;
  startingPrice: number | null;
}

export interface LicenseCategoryDetails {
  category: LicenseCategory;
  packages: CoursePackage[];
}
