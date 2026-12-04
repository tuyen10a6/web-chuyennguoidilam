import type { ReactNode } from "react";
import { PAGES } from "@/data/site";
import type { PageKey } from "@/types";
import { FloatingContact } from "./FloatingContact";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Page frame: theme class, skip link, header, `<main>`, footer and floating contact buttons. */
export function SiteShell({ page, children }: { page: PageKey; children: ReactNode }) {
  const { theme, nav } = PAGES[page];
  return (
    <div className={theme} style={{ display: "contents" }}>
      <a className="skip-link" href="#main">Bỏ qua menu, tới nội dung</a>
      <SiteHeader current={nav} />
      <main id="main">{children}</main>
      <SiteFooter />
      <FloatingContact />
    </div>
  );
}
