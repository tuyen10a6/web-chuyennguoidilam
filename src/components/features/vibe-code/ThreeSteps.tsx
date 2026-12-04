import { THREE_STEPS } from "@/data/vibe-code";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";

export function ThreeSteps() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Hiểu trong 1 phút" title="Vibe code là gì, trong 3 bước" />
        <div className="grid g-3 steps3">
          {THREE_STEPS.map((step) => (
            <div key={step.num} className="card step3 reveal">
              <span className="icon-badge lg"><Icon name={step.icon} /></span>
              <span className="num">{step.num}</span>
              <h3>{step.title}</h3>
              <p className="muted">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
