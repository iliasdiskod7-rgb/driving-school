// Centred page-width wrapper with responsive side padding. A max-w-* in className replaces the default max-w-7xl
// (both classes together would let 7xl win, since Tailwind orders utilities by size, not by className order).
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  const customWidth = /(^|\s)max-w-/.test(className ?? "");
  return <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", !customWidth && "max-w-7xl", className)}>{children}</div>;
}
