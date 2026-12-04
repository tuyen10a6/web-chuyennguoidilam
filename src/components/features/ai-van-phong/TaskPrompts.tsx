import { Icon } from "@/components/ui/Icon";
import { PromptBlock } from "@/components/ui/PromptBlock";
import { TASKS } from "@/data/ai-van-phong";

export function TaskPrompts() {
  return (
    <section className="section section--alt" id="cau-lenh">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow"><Icon name="message" />Câu lệnh mẫu</span>
          <h2>8 việc hằng ngày + câu lệnh mẫu dùng được ngay</h2>
          <p className="lead">Bấm vào một việc để mở câu lệnh. Sửa chỗ <span style={{ fontFamily: "var(--mono)", color: "var(--accent-ink)" }}>[trong ngoặc vuông]</span> rồi dán vào ChatGPT, Claude hoặc Gemini.</p>
        </div>
        <div className="grid g-4 task-grid">
          {TASKS.map((task, index) => (
            <details key={task.label} className="card task">
              <summary>
                <span className="task-top">
                  <span className="icon-badge"><Icon name={task.icon} /></span>
                  <span className="task-num">{String(index + 1).padStart(2, "0")}</span>
                </span>
                <h3>{task.title}</h3>
                <span className="task-desc">{task.desc}</span>
                <span className="open-hint"><span className="t-open">Xem câu lệnh</span><span className="t-close">Thu gọn</span></span>
              </summary>
              <div className="task-body">
                <PromptBlock label={task.label} text={task.text} />
                {task.note && <p className="note">{task.note}</p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
