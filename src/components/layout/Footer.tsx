import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { mainNav, site } from "@/config/site";
import { getServices } from "@/features/services/queries";
import { contactLinks, formatAddress } from "@/lib/contact";
import { Logo } from "./Logo";

export function Footer() {
  const services = getServices().slice(0, 6);
  return (
    <footer className="bg-ink pb-28 pt-20 text-ivory lg:pb-12">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-mist">
              {site.description}
            </p>
          </div>

          <FooterColumn title="Firm" className="lg:col-span-2">
            {mainNav.map((n) => (
              <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Services" className="lg:col-span-3">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>{s.title}</FooterLink>
            ))}
            <FooterLink href="/services">All services</FooterLink>
          </FooterColumn>

          <FooterColumn title="Visit or call" className="lg:col-span-3">
            <li>
              <address className="not-italic text-mist">{formatAddress()}</address>
            </li>
            <li><a className="tabular hover:text-champagne" href={contactLinks.tel}>{site.contact.phoneDisplay}</a></li>
            <li><a className="hover:text-champagne" href={contactLinks.mailto}>{site.contact.email}</a></li>
            {site.contact.hours.map((h) => (
              <li key={h.days} className="tabular text-mist">{h.days}: {h.opens}–{h.closes}</li>
            ))}
          </FooterColumn>
        </div>

        <div className="rule-gold mt-16 opacity-40" />

        <div className="mt-8 grid gap-4 text-[0.85rem] text-mist lg:grid-cols-12">
          <p className="lg:col-span-4">© {site.copyrightYear} {site.firmName}. {site.registration.firmRegistrationNumber}.</p>
          <p className="lg:col-span-6">{site.registration.note}</p>
          <ul className="flex gap-5 lg:col-span-2 lg:justify-end">
            <li><Link href="/privacy" className="hover:text-ivory">Privacy</Link></li>
            {site.social.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="font-display text-[1.3rem] text-champagne">{title}</h2>
      <ul className="mt-5 grid gap-3 text-[0.95rem]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-ivory/80 transition-colors hover:text-champagne">{children}</Link>
    </li>
  );
}
