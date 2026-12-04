import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";

export function HomeHero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid media-last">
          <div className="hero-head">
            <span className="eyebrow"><Icon name="sparkle" />AI thực chiến cho người đi làm</span>
            <h1>Người đi làm bình thường vẫn tự làm được website, video và cả báo cáo bằng AI</h1>
          </div>
          <div className="hero-body">
            <p className="lead">AI không khó, chỉ là bạn chưa thấy người ta dùng thật thế nào. Mình làm IT thực chiến, dùng AI hằng ngày để làm web, dựng video và bớt hàng giờ việc văn phòng lặp lại. Những gì mình chia sẻ ở đây đều đã dùng trong công việc thật, giải thích đơn giản để bạn làm theo ngay hôm nay.</p>
            <div className="btn-row">
              <ContactLink kind="zalo" className="btn btn-primary"><Icon name="gift" />Nhận quà free qua Zalo</ContactLink>
              <a className="btn btn-ghost" href="#huong">Xem 3 hướng học</a>
            </div>
          </div>
          <div className="hero-media">
            <div className="desk-art" role="img" aria-label="Minh họa bàn làm việc có laptop, xung quanh là 3 câu hỏi: báo cáo xong trong 10 phút, tự làm web cho công ty, video AI làm kiểu gì">
              <svg className="art" viewBox="0 0 460 300" aria-hidden="true" focusable="false">
                <rect className="a-desk" x="8" y="256" width="444" height="12" rx="6" />
                <rect className="a-desk" x="40" y="266" width="10" height="34" />
                <rect className="a-desk" x="410" y="266" width="10" height="34" />
                <rect className="a-dark" x="128" y="118" width="204" height="130" rx="12" />
                <rect className="a-card" x="138" y="128" width="184" height="110" rx="5" />
                <rect fill="#f0826a" x="150" y="140" width="64" height="8" rx="4" />
                <rect className="a-line" x="150" y="156" width="120" height="6" rx="3" />
                <rect className="a-line" x="150" y="168" width="92" height="6" rx="3" />
                <rect fill="#2f6fed" x="150" y="204" width="16" height="24" rx="3" />
                <rect fill="#10a37f" x="172" y="192" width="16" height="36" rx="3" />
                <rect fill="#ff4d6d" x="194" y="182" width="16" height="46" rx="3" />
                <circle className="a-soft-green" cx="288" cy="205" r="18" />
                <path d="M280 205l6 6 10-11" fill="none" stroke="#10a37f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <path className="a-dark" d="M104 244h252l-8 12H112z" />
                <rect className="a-pot" x="46" y="214" width="38" height="42" rx="7" />
                <path d="M65 214c-2-20-14-30-26-32 2 14 10 26 26 32zM65 214c2-24 12-36 26-40 0 16-8 32-26 40zM65 214c0-18 0-30 0-38" fill="#10a37f" stroke="#10a37f" strokeWidth="2" strokeLinejoin="round" />
                <rect fill="#f0826a" x="372" y="218" width="32" height="38" rx="7" />
                <path d="M404 228h6a7 7 0 0 1 0 14h-6" fill="none" stroke="#f0826a" strokeWidth="4" />
                <path className="a-steam" d="M380 208c0-6 6-6 6-12M392 208c0-6 6-6 6-12" fill="none" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <p className="bubble b1">Báo cáo xong trong 10 phút?</p>
              <p className="bubble b2">Tự làm web cho công ty?</p>
              <p className="bubble b3">Video AI làm kiểu gì?</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
