import { SectionHead } from "@/components/ui/SectionHead";
import { ROADMAP } from "@/data/ai-van-phong";

export function Roadmap() {
  return (
    <section className="section" id="lo-trinh">
      <div className="wrap">
        <SectionHead
          eyebrow="Lộ trình"
          eyebrowIcon="list"
          title="Lộ trình 4 tuần, mỗi tối 30 phút"
          lead="Học việc nào, áp dụng ngay vào việc đó ở công ty hôm sau."
        />
        <ol className="roadmap">
          {ROADMAP.map((step, index) => (
            <li key={step.week} className="road-step reveal">
              <span className="road-dot">{index + 1}</span>
              <div>
                <span className="week">{step.week}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
