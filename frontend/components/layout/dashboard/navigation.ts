// Sidebar items per role. `key` maps to Dashboard.<area>.nav.<key> and Dashboard.descriptions.<key>.
import type { Role } from "@/lib/auth/roles";

export type NavIcon =
  | "home" | "profile" | "progress" | "appointments" | "theoryTests" | "payments"
  | "messages" | "students" | "instructors" | "vehicles" | "categories" | "packages" | "posts" | "faqs";

export interface NavItem {
  key: NavIcon;
  href: string;
}

export const areaKey: Record<Role, "student" | "instructor" | "admin"> = {
  Student: "student",
  Instructor: "instructor",
  Admin: "admin",
};

export const navigation: Record<Role, NavItem[]> = {
  Student: [
    { key: "home", href: "/student" },
    { key: "profile", href: "/student/profile" },
    { key: "progress", href: "/student/progress" },
    { key: "appointments", href: "/student/appointments" },
    { key: "theoryTests", href: "/student/theory-tests" },
    { key: "payments", href: "/student/payments" },
  ],
  Instructor: [{ key: "home", href: "/instructor" }],
  Admin: [
    { key: "home", href: "/admin" },
    { key: "messages", href: "/admin/messages" },
    { key: "students", href: "/admin/students" },
    { key: "instructors", href: "/admin/instructors" },
    { key: "vehicles", href: "/admin/vehicles" },
    { key: "categories", href: "/admin/categories" },
    { key: "packages", href: "/admin/packages" },
    { key: "appointments", href: "/admin/appointments" },
    { key: "posts", href: "/admin/posts" },
    { key: "faqs", href: "/admin/faqs" },
    { key: "theoryTests", href: "/admin/theory-tests" },
  ],
};
