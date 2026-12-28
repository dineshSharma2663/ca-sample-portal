import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "outline-light" | "quiet";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.005em] " +
  "transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-[var(--ease-out-quint)] " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-champagne text-ink hover:bg-[color-mix(in_oklab,var(--color-champagne)_86%,white)] " +
    "shadow-[inset_0_-1px_0_rgba(0,0,0,0.12)] hover:shadow-[0_10px_30px_-12px_color-mix(in_oklab,var(--color-champagne)_70%,transparent)]",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
  "outline-light": "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
  quiet: "text-current underline decoration-champagne/70 decoration-1 underline-offset-[6px] hover:decoration-current px-0!",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

type LinkButtonProps = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className">;
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className">;

/** One button style system for links and buttons. External links open safely in a new tab. */
export function Button({ variant = "primary", size = "md", className, children, ...rest }: LinkButtonProps | NativeButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as Omit<LinkButtonProps, keyof CommonProps>;
    if (/^(https?:|tel:|mailto:)/.test(href)) {
      const newTab = href.startsWith("http");
      return (
        <a href={href} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...anchorProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as Omit<NativeButtonProps, keyof CommonProps | "href">;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
