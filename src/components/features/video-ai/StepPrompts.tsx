import { Icon } from "@/components/ui/Icon";
import { PromptBlock } from "@/components/ui/PromptBlock";
import { SectionHead } from "@/components/ui/SectionHead";
import { STEP_PROMPTS } from "@/data/video-ai";

export function StepPrompts() {
  return (
    <section className="section" id="prompt">
      <div className="wrap">
        <SectionHead
          eyebrow="Prompt mẫu"
          eyebrowIcon="message"
          title="Prompt mẫu cho từng bước"
          lead="Mở từng mục, sửa chỗ trong ngoặc vuông rồi copy."
        />
        <div className="accordion">
          {STEP_PROMPTS.map((step, index) => (
            <details key={step.label} className="acc" open={index === 0}>
              <summary>
                <span className="icon-badge"><Icon name={step.icon} /></span>
                <span className="ttl">{step.title}<small>{step.subtitle}</small></span>
              </summary>
              <div className="acc-body">
                <PromptBlock label={step.label} text={step.text} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
