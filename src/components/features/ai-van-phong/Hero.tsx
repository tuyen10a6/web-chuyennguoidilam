import Link from "next/link";
import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-head">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Trang chủ</Link></li>
                <li><span aria-current="page">AI cho dân văn phòng</span></li>
              </ol>
            </nav>
            <span className="eyebrow"><Icon name="office" />AI cho dân văn phòng</span>
            <h1>Tăng tốc x10 việc văn phòng hằng ngày với AI</h1>
          </div>
          <div className="hero-body">
            <p className="lead">Email, báo cáo, Excel, họp hành, slide: những việc lặp lại mỗi ngày đang ăn mất của bạn vài tiếng. Học cách để AI làm phần nặng, bạn chỉ kiểm tra và quyết định.</p>
            <div className="btn-row">
              <ContactLink kind="zalo" className="btn btn-primary"><Icon name="gift" />Nhận 50 câu lệnh free</ContactLink>
              <a className="btn btn-ghost" href="#lo-trinh">Xem lộ trình</a>
            </div>
          </div>
          <div className="hero-media">
            <div className="card day-card" role="img" aria-label="Một ngày làm việc: trước khi dùng AI 8 tiếng, sau khi dùng AI khoảng 2 tiếng cho các việc lặp lại. Ví dụ ước tính.">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                <h2 className="h3" style={{ fontSize: "20px" }}>Một ngày làm việc</h2>
                <span className="chip accent">Việc lặp lại</span>
              </div>
              <div className="mini-tasks">
                <span className="chip">Email</span>
                <span className="chip">Excel</span>
                <span className="chip">Biên bản</span>
                <span className="chip">Báo cáo</span>
                <span className="chip">Slide</span>
              </div>
              <div className="row">
                <div className="row-head"><span className="muted">Trước</span><span>8 tiếng</span></div>
                <div className="bar before"><i></i></div>
              </div>
              <div className="row">
                <div className="row-head"><span style={{ color: "var(--accent-ink)" }}>Sau</span><span style={{ color: "var(--accent-ink)" }}>khoảng 2 tiếng</span></div>
                <div className="bar after"><i></i></div>
              </div>
              <div className="saved"><Icon name="clock" /><span>Dư ra khoảng 6 tiếng cho việc cần suy nghĩ</span></div>
              <p className="est">Ví dụ ước tính, tùy công việc của mỗi người.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
