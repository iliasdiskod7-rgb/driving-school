// Icon for a dashboard navigation key.
import {
  BookOpenCheck, CalendarClock, Car, CircleHelp, GraduationCap, House, Inbox, Layers,
  Newspaper, Package, TrendingUp, UserRound, Users, Wallet, type LucideProps,
} from "lucide-react";
import type { NavIcon as Key } from "./navigation";

const icons: Record<Key, React.ComponentType<LucideProps>> = {
  home: House, profile: UserRound, progress: TrendingUp, appointments: CalendarClock, theoryTests: BookOpenCheck,
  payments: Wallet, messages: Inbox, students: Users, instructors: GraduationCap, vehicles: Car, categories: Layers,
  packages: Package, posts: Newspaper, faqs: CircleHelp,
};

export function NavIcon({ name, ...props }: { name: Key } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden {...props} />;
}
