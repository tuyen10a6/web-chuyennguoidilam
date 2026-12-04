import type { NavKey } from "@/types";
import { Logo } from "./Logo";
import { NavMenu } from "./NavMenu";

export function SiteHeader({ current }: { current: NavKey | null }) {
  return (
    <header className="site-header">
      <nav className="nav wrap" aria-label="Menu chính">
        <Logo />
        <NavMenu current={current} />
      </nav>
    </header>
  );
}
