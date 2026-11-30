// Central map of API routes.
export const endpoints = {
  licenseCategories: (locale: string) => `/api/license-categories?locale=${locale}`,
  licenseCategory: (slug: string, locale: string) => `/api/license-categories/${encodeURIComponent(slug)}?locale=${locale}`,
  coursePackages: (locale: string) => `/api/course-packages?locale=${locale}`,
  faqs: (locale: string) => `/api/faqs?locale=${locale}`,
  contactMessages: "/api/contact-messages",
  preRegistration: "/api/contact-messages/pre-registration",
  auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
    logout: "/api/auth/logout",
    refresh: "/api/auth/refresh",
    me: "/api/auth/me",
    forgotPassword: "/api/auth/forgot-password",
    resetPassword: "/api/auth/reset-password",
  },
} as const;
