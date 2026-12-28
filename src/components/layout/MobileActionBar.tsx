import { site } from "@/config/site";
import { contactLinks } from "@/lib/contact";

/** Thumb-reach actions on phones: call, WhatsApp and book. */
export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.75rem] font-medium";
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-champagne/25 bg-ink/95 pb-[env(safe-area-inset-bottom)] text-ivory backdrop-blur-md lg:hidden"
    >
      <a href={contactLinks.tel} className={item}>
        <PhoneIcon />
        Call
      </a>
      {site.features.showWhatsApp ? (
        <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className={item}>
          <ChatIcon />
          WhatsApp
        </a>
      ) : null}
      <a href="/contact#consultation" className={`${item} bg-champagne text-ink`}>
        <CalendarIcon />
        Book
      </a>
    </nav>
  );
}

const iconProps = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true } as const;

function PhoneIcon() {
  return (
    <svg {...iconProps}>
      <path d="M5 4h3.5l1.6 4.2-2.1 1.4a11 11 0 0 0 6.4 6.4l1.4-2.1L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" strokeLinejoin="round" />
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z" strokeLinejoin="round" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="5.5" width="16" height="14" rx="1.5" />
      <path d="M4 10h16M9 3.5v4M15 3.5v4" strokeLinecap="round" />
    </svg>
  );
}
