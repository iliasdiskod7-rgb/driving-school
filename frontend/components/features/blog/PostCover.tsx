// Illustrated cover for a post: gradient, dot pattern and a floating icon (placeholder for real photos).
import { CloudRain, GraduationCap, Motorbike, Newspaper } from "lucide-react";
import type { PostIcon } from "@/lib/content/blog";
import { cn } from "@/lib/utils/cn";

const icons = { exam: GraduationCap, rain: CloudRain, moto: Motorbike, news: Newspaper } as const;

export function PostCover({ icon, gradient, className, large = false }: { icon: PostIcon; gradient: string; className?: string; large?: boolean }) {
  const Icon = icons[icon];
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br", gradient, className)}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.25)_1px,transparent_0)] [background-size:18px_18px]" />
      <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute inset-0 grid place-items-center">
        <Icon className={cn("text-white/90 drop-shadow-lg transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110", large ? "h-28 w-28" : "h-16 w-16")} strokeWidth={1.4} aria-hidden />
      </div>
    </div>
  );
}
