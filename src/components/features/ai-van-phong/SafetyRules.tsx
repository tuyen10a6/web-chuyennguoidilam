import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { SAFETY_RULES } from "@/data/ai-van-phong";

export function SafetyRules() {
  return (
    <section className="section section--alt">
      <div className="wrap">
        <SectionHead eyebrow="An toàn" eyebrowIcon="shield" title="3 nguyên tắc dùng AI an toàn ở công ty" />
        <div className="grid g-3">
          {SAFETY_RULES.map((rule) => (
            <div key={rule.title} className="card rule reveal">
              <span className="icon-badge"><Icon name={rule.icon} /></span>
              <h3>{rule.title}</h3>
              <p className="muted">{rule.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
