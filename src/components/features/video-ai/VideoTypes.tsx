import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { VIDEO_TYPES } from "@/data/video-ai";

export function VideoTypes() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="6 loại video" title="Bạn có thể làm những loại video nào?" />
        <div className="grid g-3">
          {VIDEO_TYPES.map((type) => (
            <div key={type.title} className="card vtype reveal">
              <span className="icon-badge"><Icon name={type.icon} /></span>
              <h3>{type.title}</h3>
              <p className="muted">{type.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
