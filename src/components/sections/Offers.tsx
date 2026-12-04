import type { ReactNode } from "react";
import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import type { IconName } from "@/types";

type OfferBase = {
  title: string;
  /** Price line, e.g. "0đ" or "1.490.000đ". */
  price: string;
  /** Original price shown struck through above `price` during a sale, e.g. "2.900.000đ". */
  oldPrice?: string;
  /** Shows the price at 22px, for non-numeric prices such as "Báo giá theo số người". */
  smallPrice?: boolean;
  features: readonly ReactNode[];
  ctaLabel: string;
  ctaVariant: "btn-ghost" | "btn-primary";
};

/** "2.900.000đ" -> 2900000. */
function toNumber(price: string): number {
  return Number(price.replace(/\D/g, ""));
}

/** A regular offer shows an icon; a featured one shows a badge and gets the `featured` class. */
export type OfferItem = OfferBase & ({ icon: IconName; badge?: undefined } | { icon?: undefined; badge: string });

type OffersProps = {
  eyebrow: string;
  title: string;
  items: readonly OfferItem[];
};

/** "Học hoặc thuê" section with three offer cards, each with a Zalo button. */
export function Offers({ eyebrow, title, items }: OffersProps) {
  return (
    <section className="section section--alt">
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title={title} />
        <div className="grid g-3 offers">
          {items.map((item) => (
            <article key={item.title} className={item.badge ? "card offer featured" : "card offer"}>
              {item.icon ? (
                <span className="icon-badge"><Icon name={item.icon} /></span>
              ) : (
                <span className="badge">{item.badge}</span>
              )}
              <h3>{item.title}</h3>
              {item.oldPrice && (
                <p className="price-old">
                  <span className="sr-only">Giá gốc </span><del>{item.oldPrice}</del>
                  <span className="sale-tag">Giảm {Math.round((1 - toNumber(item.price) / toNumber(item.oldPrice)) * 100)}%</span>
                </p>
              )}
              <p
                className={item.oldPrice ? "price price--sale" : "price"}
                style={item.smallPrice ? { fontSize: "22px" } : undefined}
              >
                {item.oldPrice && <span className="sr-only">Giá ưu đãi </span>}
                {item.price}
              </p>
              <ul className="check-list">
                {item.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <ContactLink kind="zalo" className={`btn ${item.ctaVariant}`}>{item.ctaLabel}</ContactLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
