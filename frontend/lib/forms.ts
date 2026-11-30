// Shared client-side validation helpers for public forms (server re-validates everything).
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const phonePattern = /^[0-9+()\-\s]{7,30}$/;

export type FieldErrors<K extends string> = Partial<Record<K, string>>;
