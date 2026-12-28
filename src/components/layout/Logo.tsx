import Link from "next/link";
import { ArchMark } from "@/components/art/ArchMark";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link href="/" onClick={onNavigate} className={cn("group flex items-center gap-3", className)} aria-label={`${site.firmName}, home`}>
      <ArchMark className="h-8 w-7 text-champagne transition-transform duration-500 group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[1.3rem] tracking-[-0.01em]">{site.logo.wordmark}</span>
        <span className="mt-1 whitespace-nowrap text-[0.7rem] text-current/60">{site.tagline}</span>
      </span>
    </Link>
  );
}
