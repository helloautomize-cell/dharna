import { ClientBoot } from "./ClientBoot";
import { Header, MobileBar, UtilityBar } from "./Header";
import { Footer } from "./Closing";

/** Shared page frame: skip link, top bars, footer, mobile bar and optional JSON-LD. */
export function PageShell({ children, jsonLd }: { children: React.ReactNode; jsonLd?: object }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <ClientBoot /><UtilityBar /><Header home="/" />
      <main id="main">{children}</main>
      <Footer /><MobileBar />
      {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /> : null}
    </>
  );
}
