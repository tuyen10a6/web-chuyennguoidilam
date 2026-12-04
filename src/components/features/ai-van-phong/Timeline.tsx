import { SectionHead } from "@/components/ui/SectionHead";
import { TIMELINE } from "@/data/ai-van-phong";

export function Timeline() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          eyebrow="Ví dụ ước tính"
          eyebrowIcon="clock"
          title="Một ngày làm việc: trước và sau khi dùng AI"
          lead="Cùng một danh sách việc, chỉ khác là có AI làm bản nháp đầu tiên. Bạn vẫn đọc lại và chỉnh trước khi gửi."
        />
        <ol className="timeline">
          {TIMELINE.map((item) => (
            <li key={item.time} className="tl-item reveal">
              <span className="tl-time">{item.time}</span>
              <div className="card tl-card">
                <h3>{item.title}</h3>
                <div className="ba">
                  <div className="ba-col ba-before"><span className="k">Trước</span><span className="v">{item.before}</span></div>
                  <div className="ba-col ba-after"><span className="k">Sau</span><span className="v">{item.after}</span></div>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="summary-box">
          <strong>Tiết kiệm khoảng 6 tiếng mỗi ngày với việc lặp lại</strong>
          <span className="small">Ví dụ ước tính: 460 phút → 90 phút</span>
        </div>
      </div>
    </section>
  );
}
