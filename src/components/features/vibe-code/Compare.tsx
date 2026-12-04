import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { COMPARE_CARDS } from "@/data/vibe-code";

export function Compare() {
  return (
    <section className="section section--alt">
      <div className="wrap">
        <SectionHead eyebrow="Học hoặc thuê" title="Tự học hay thuê mình làm?" />
        <div className="compare">
          {COMPARE_CARDS.map((card) => (
            <div key={card.title} className={card.cardClass}>
              <span className="icon-badge"><Icon name={card.icon} /></span>
              <h3>{card.title}</h3>
              <p className="muted">{card.subtitle}</p>
              <dl>
                {card.rows.map((row) => (
                  <div key={row.term}>
                    <dt>{row.term}</dt>
                    <dd>{row.detail}</dd>
                  </div>
                ))}
              </dl>
              <ContactLink kind="zalo" className={card.ctaClass}>{card.cta}</ContactLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
