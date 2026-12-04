import Link from "next/link";
import { SectionHead } from "@/components/ui/SectionHead";
import { Icon } from "@/components/ui/Icon";
import { HOME_PATH_CARDS } from "@/data/home";

export function PathCards() {
  return (
    <section className="section" id="huong">
      <div className="wrap">
        <SectionHead
          eyebrow="3 hướng học"
          title="Bạn muốn bắt đầu từ đâu?"
          lead="Chọn một hướng hợp với việc bạn đang làm. Học xong hướng nào, áp dụng được ngay hướng đó."
        />
        <div className="grid g-3">
          {HOME_PATH_CARDS.map((card) => (
            <article key={card.href} className={`card path-card ${card.pathClass} reveal`}>
              <div className="top"></div>
              <div className="icon-badge lg"><Icon name={card.icon} /></div>
              <h3><Link href={card.href}>{card.title}</Link></h3>
              <p className="muted">{card.text}</p>
              <ul className="check-list">
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <span className="text-link" aria-hidden="true">Xem chi tiết <Icon name="arrow" /></span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
