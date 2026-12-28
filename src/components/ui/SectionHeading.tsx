import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

/** Title plus optional standfirst. No eyebrow labels: the title does the work. */
export function SectionHeading({ id, title, intro, dark, as: Tag = "h2", className }: Props) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Tag id={id} className={Tag === "h1" ? "text-h1" : "text-h2"}>
        {title}
      </Tag>
      {intro ? <p className={cn("mt-5 text-lead prose-measure", dark ? "text-mist" : "text-slate")}>{intro}</p> : null}
    </div>
  );
}
