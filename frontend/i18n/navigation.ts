// Locale-aware Link/redirect/useRouter. Use these instead of next/link & next/navigation.
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
