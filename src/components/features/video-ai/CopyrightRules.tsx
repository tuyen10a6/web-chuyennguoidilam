import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { COPYRIGHT_RULES } from "@/data/video-ai";

export function CopyrightRules() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Làm đúng" eyebrowIcon="shield" title="Lưu ý bản quyền và đạo đức" />
        <div className="grid g-3">
          {COPYRIGHT_RULES.map((rule) => (
            <div key={rule.title} className="card warn reveal">
              <span className="icon-badge"><Icon name={rule.icon} /></span>
              <div>
                <h3>{rule.title}</h3>
                <p>{rule.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
