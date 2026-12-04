import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { PIPELINE_STEPS } from "@/data/video-ai";

export function Pipeline() {
  return (
    <section className="section section--alt" id="quy-trinh">
      <div className="wrap">
        <SectionHead
          eyebrow="Quy trình"
          eyebrowIcon="list"
          title="Quy trình 6 bước làm 1 video"
          lead="Thời gian là ví dụ ước tính cho một video 60 giây, khi bạn đã quen quy trình."
        />
        <ol className="pipeline">
          {PIPELINE_STEPS.map((step, index) => (
            <li key={step.title} className="pipe-step reveal">
              <span className="pipe-dot">{index + 1}</span>
              <div className="card pipe-card">
                <h3>{step.title}</h3>
                <div className="chips">
                  {step.chips.map((chip) => (
                    <span key={chip} className="chip">{chip}</span>
                  ))}
                </div>
                <span className="time"><Icon name="clock" />{step.time}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
