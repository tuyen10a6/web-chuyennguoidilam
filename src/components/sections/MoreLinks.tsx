import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/types";

export type MoreLink = {
  /** Accent class of the card: `path-ai`, `path-vibe` or `path-video`. */
  pathClass: "path-ai" | "path-vibe" | "path-video";
  /** Clean route, e.g. `/vibe-code`. */
  href: string;
  icon: IconName;
  title: string;
  text: string;
};

/** "Xem thêm hướng khác" cards linking to other learning paths. */
export function MoreLinks({ items }: { items: readonly MoreLink[] }) {
  return (
    <section className="section section--tight section--alt">
      <div className="wrap">
        <h2 style={{ marginBottom: "24px" }}>Xem thêm hướng khác</h2>
        <div className="grid g-2">
          {items.map((item) => (
            <Link key={item.href} className={`card more-card ${item.pathClass}`} href={item.href}>
              <span className="icon-badge"><Icon name={item.icon} /></span>
              <span className="text">
                <strong>{item.title}</strong>
                <span className="muted small">{item.text}</span>
              </span>
              <svg className="i arrow" aria-hidden="true"><use href="#i-arrow" /></svg>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
