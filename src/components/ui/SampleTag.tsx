import { cn } from "@/lib/cn";

/** Marks fictional content so a demo is never mistaken for real claims. */
export function SampleTag({ className, label = "Sample" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-current/25 px-2 py-0.5 text-[0.72rem] font-medium leading-none opacity-80",
        className,
      )}
    >
      {label}
    </span>
  );
}
