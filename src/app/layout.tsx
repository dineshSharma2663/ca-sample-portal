import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SkipLink } from "@/components/layout/SkipLink";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { site } from "@/config/site";
import { themes } from "@/config/themes";
import { ThemePicker } from "@/components/ui/ThemePicker";
import { organizationSchema } from "@/lib/schema";
import { themeCss, themeInitScript } from "@/lib/theme";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.firmName} | Chartered Accountants in New Delhi`,
    template: `%s | ${site.firmName}`,
  },
  description: site.description,
  keywords: site.seo.keywords,
  applicationName: site.firmName,
  openGraph: {
    siteName: site.firmName,
    locale: site.locale,
    type: "website",
  },
  // A demo should never compete in search results. Set isDemo to false for a client.
  robots: site.isDemo ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: themes[site.theme].colors.ink,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-theme={site.theme} className={`${display.variable} ${sans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(site.theme) }} />
        {site.features.themeSwitcher ? <script dangerouslySetInnerHTML={{ __html: themeInitScript() }} /> : null}
      </head>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <DemoBanner />
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
        </MotionProvider>
        <Footer />
        <MobileActionBar />
        {site.features.themeSwitcher ? <ThemePicker /> : null}
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
