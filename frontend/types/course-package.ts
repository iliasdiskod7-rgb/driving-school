// Mirrors CoursePackageDto.
export interface CoursePackage {
  id: string;
  licenseCategoryId: string;
  categoryCode: string;
  categorySlug: string;
  name: string;
  description: string | null;
  theoryLessons: number;
  practicalLessons: number;
  price: number;
  displayOrder: number;
}
