import Link from "next/link";
import type { ReactNode } from "react";
import { ArchMark } from "@/components/art/ArchMark";
import { Container } from "@/components/ui/Container";

type Crumb = { label: string; href: string };

/** Opening band for inner pages: breadcrumb, title and standfirst on ink. */
export function PageHero({ title, intro, crumbs = [], children }: { title: string; intro?: string; crumbs?: Crumb[]; children?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-ink pb-16 pt-14 text-ivory sm:pb-20 sm:pt-20 lg:pb-24">
      <ArchMark className="pointer-events-none absolute -bottom-10 right-[-4rem] -z-10 h-[26rem] w-[22rem] text-champagne/20 sm:right-[4%]" strokeWidth={0.35} />
      <Container>
        {crumbs.length ? (
          <nav aria-label="Breadcrumb" className="mb-10 text-[0.85rem] text-mist">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-ivory">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex gap-2">
                  <span aria-hidden="true">/</span>
                  <Link href={c.href} className="hover:text-ivory">{c.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 id="page-title" className="text-h1 max-w-[18ch]">{title}</h1>
        {intro ? <p className="mt-6 max-w-[56ch] text-lead text-mist">{intro}</p> : null}
        {children}
      </Container>
    </section>
  );
}
