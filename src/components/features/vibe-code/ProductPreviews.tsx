import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * Small, realistic screens for the "Bạn có thể làm gì?" cards. Each one is a
 * light page inside a browser frame, like a site that is already live.
 */
function Frame({ url, color, children }: { url: string; color: string; children: ReactNode }) {
  return (
    <div className="pv" style={{ "--pv": color } as CSSProperties} aria-hidden="true">
      <div className="pv-bar"><i></i><i></i><i></i><span>{url}</span></div>
      <div className="pv-page">{children}</div>
    </div>
  );
}

/* ---------- Cho cá nhân ---------- */

export function PortfolioPreview() {
  return (
    <Frame url="thaolinh.vercel.app" color="#4f46e5">
      <div className="pv-row pv-gap">
        <span className="pv-avatar">TL</span>
        <div>
          <p className="pv-h">Nguyễn Thảo Linh</p>
          <p className="pv-muted">Kế toán tổng hợp · 5 năm kinh nghiệm</p>
        </div>
      </div>
      <div className="pv-row pv-gap-sm">
        <span className="pv-btn">Tải CV</span>
        <span className="pv-btn pv-btn--ghost">Liên hệ</span>
      </div>
      <p className="pv-label">Dự án</p>
      <div className="pv-cols3">
        {["Báo cáo thuế Q3", "Dashboard chi phí", "Đối soát công nợ"].map((name, i) => (
          <div key={name} className="pv-tile">
            <span className="pv-thumb" style={{ opacity: 1 - i * 0.25 }}></span>
            <span>{name}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function LandingPreview() {
  return (
    <Frame url="nenmoc.vercel.app" color="#a16207">
      <div className="pv-nav"><strong>Mộc · Nến thơm</strong><span>Sản phẩm · Đánh giá</span></div>
      <div className="pv-split">
        <div className="pv-stack">
          <p className="pv-h pv-h--lg">Nến tinh dầu, đốt được 40 giờ</p>
          <p className="pv-muted">Sáp đậu nành · Giao toàn quốc</p>
          <p className="pv-price"><del>250.000đ</del> 189.000đ</p>
          <span className="pv-btn"><Icon name="zalo" />Đặt qua Zalo</span>
        </div>
        <div className="pv-photo pv-photo--candle"><span className="pv-jar"><i></i></span></div>
      </div>
      <p className="pv-muted">★★★★★ 4,9 · 320 đánh giá</p>
    </Frame>
  );
}

const EXPENSES = [
  { name: "Ăn uống", amount: "3.150.000đ", share: 37, color: "#0f766e" },
  { name: "Nhà ở", amount: "2.500.000đ", share: 30, color: "#2563eb" },
  { name: "Đi lại", amount: "980.000đ", share: 12, color: "#d97706" },
];

export function ExpensePreview() {
  return (
    <Frame url="chitieu-cua-toi.vercel.app" color="#0f766e">
      <div className="pv-row pv-between">
        <p className="pv-h">Tháng 11</p>
        <span className="pv-chip">+ Thêm khoản chi</span>
      </div>
      <div className="pv-panel">
        <p className="pv-muted">Đã chi / ngân sách</p>
        <p className="pv-big">8.420.000đ <span className="pv-muted">/ 12.000.000đ</span></p>
        <span className="pv-meter"><i style={{ width: "70%" }}></i></span>
      </div>
      {EXPENSES.map((item) => (
        <div key={item.name} className="pv-row pv-between pv-line">
          <span className="pv-row pv-gap-sm"><span className="pv-dot" style={{ background: item.color }}></span>{item.name}</span>
          <span><span className="pv-muted">{item.share}% · </span><strong>{item.amount}</strong></span>
        </div>
      ))}
    </Frame>
  );
}

export function WeddingPreview() {
  return (
    <Frame url="tuan-mai.wedding" color="#5b7353">
      <div className="pv-wedding">
        <p className="pv-kicker">Trân trọng kính mời</p>
        <p className="pv-serif">Tuấn &amp; Mai</p>
        <p className="pv-date">Chủ nhật · 13.06.2027 · 11:00</p>
        <p className="pv-muted">Riverside Palace, 360D Bến Vân Đồn, Q.4</p>
        <div className="pv-row pv-gap-sm">
          <span className="pv-btn pv-btn--ghost">Xem bản đồ</span>
          <span className="pv-btn">Xác nhận tham dự</span>
        </div>
      </div>
    </Frame>
  );
}

export function LoanPreview() {
  return (
    <Frame url="tinhlaivay.vercel.app" color="#1d4ed8">
      <p className="pv-h">Tính tiền trả góp mua nhà</p>
      <div className="pv-split pv-split--even">
        <div className="pv-stack pv-gap-sm">
          <label className="pv-field"><span>Số tiền vay</span><b>1.500.000.000đ</b></label>
          <label className="pv-field"><span>Lãi suất</span><b>8,5%/năm</b></label>
          <label className="pv-field"><span>Thời hạn</span><b>20 năm</b></label>
        </div>
        <div className="pv-result">
          <span>Trả mỗi tháng</span>
          <b>13.017.000đ</b>
          <span className="pv-muted">Tổng lãi 1,62 tỷ</span>
        </div>
      </div>
    </Frame>
  );
}

export function LinkBioPreview() {
  return (
    <Frame url="hanhnauan.bio" color="#e0533d">
      <div className="pv-bio">
        <span className="pv-avatar pv-avatar--lg">H</span>
        <p className="pv-h">Hạnh Nấu Ăn</p>
        <p className="pv-muted">Món nhà làm 15 phút · 124K người theo dõi</p>
        <span className="pv-link"><Icon name="facebook" />Facebook</span>
        <span className="pv-link"><Icon name="zalo" />Nhóm Zalo công thức</span>
        <span className="pv-link pv-link--solid">Bộ dao bếp mình đang dùng</span>
      </div>
    </Frame>
  );
}

/* ---------- Cho công ty ---------- */

export function CompanyPreview() {
  return (
    <Frame url="anphatlogistics.vn" color="#1e3a8a">
      <div className="pv-nav"><strong>An Phát Logistics</strong><span>Dịch vụ · Về chúng tôi · Liên hệ</span></div>
      <div className="pv-hero">
        <p className="pv-h pv-h--lg">Giao hàng Bắc – Nam trong 48 giờ</p>
        <p>Kho bãi tại Hà Nội, Đà Nẵng, TP.HCM</p>
        <span className="pv-btn pv-btn--light">Nhận báo giá</span>
      </div>
      <div className="pv-cols3 pv-stats">
        <div><b>12 năm</b><span>hoạt động</span></div>
        <div><b>300+</b><span>doanh nghiệp</span></div>
        <div><b>63</b><span>tỉnh thành</span></div>
      </div>
    </Frame>
  );
}

const DAYS = [["T2", "8"], ["T3", "9"], ["T4", "10"], ["T5", "11"], ["T6", "12"], ["T7", "13"]];

export function BookingPreview() {
  return (
    <Frame url="spalan.vn/dat-lich" color="#be185d">
      <p className="pv-h">Đặt lịch · Spa Lan</p>
      <div className="pv-days">
        {DAYS.map(([day, date]) => (
          <span key={date} className={date === "10" ? "is-on" : undefined}><small>{day}</small>{date}</span>
        ))}
      </div>
      <div className="pv-row pv-gap-sm pv-wrap">
        {["09:00", "10:30", "14:00", "16:30"].map((time) => (
          <span key={time} className={time === "14:00" ? "pv-chip is-on" : "pv-chip"}>{time}</span>
        ))}
      </div>
      <div className="pv-row pv-gap-sm">
        <span className="pv-input">Chị Ngọc · 0903 *** 218</span>
        <span className="pv-btn">Đặt lịch</span>
      </div>
      <p className="pv-saved">✓ Đã lưu vào bảng Google Sheets</p>
    </Frame>
  );
}

export function DashboardPreview() {
  return (
    <Frame url="noibo.anphat.vn/doanh-so" color="#047857">
      <div className="pv-cols3 pv-kpis">
        <div><span>Hôm nay</span><b>48,2tr</b><em>▲ 12%</em></div>
        <div><span>Tháng 11</span><b>1,26 tỷ</b><em>▲ 8%</em></div>
        <div><span>Đơn hàng</span><b>312</b><em className="is-down">▼ 3%</em></div>
      </div>
      <div className="pv-chart">
        <svg viewBox="0 0 200 60" preserveAspectRatio="none">
          <path d="M0 48 L20 44 L40 46 L60 36 L80 38 L100 28 L120 31 L140 22 L160 24 L180 14 L200 10 L200 60 L0 60Z" fill="var(--pv)" opacity="0.12" />
          <path d="M0 48 L20 44 L40 46 L60 36 L80 38 L100 28 L120 31 L140 22 L160 24 L180 14 L200 10" fill="none" stroke="var(--pv)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="pv-row pv-between pv-muted"><span>1/11</span><span>15/11</span><span>30/11</span></div>
      </div>
    </Frame>
  );
}

const JOBS = [
  { title: "Kế toán tổng hợp", meta: "Hà Nội · 15–20 triệu" },
  { title: "Nhân viên kho", meta: "Bình Dương · 9–11 triệu" },
  { title: "Sales B2B", meta: "TP.HCM · 12 triệu + hoa hồng" },
];

export function JobsPreview() {
  return (
    <Frame url="anphat.vn/tuyen-dung" color="#6d28d9">
      <div className="pv-row pv-between">
        <p className="pv-h">Đang tuyển 3 vị trí</p>
        <span className="pv-muted">Cập nhật 28/11</span>
      </div>
      {JOBS.map((job) => (
        <div key={job.title} className="pv-job">
          <div>
            <b>{job.title}</b>
            <span className="pv-muted">{job.meta}</span>
          </div>
          <span className="pv-btn">Ứng tuyển</span>
        </div>
      ))}
    </Frame>
  );
}

const QUOTE_LINES = [
  ["Tờ rơi A5 × 2.000", "1.600.000đ"],
  ["Standee 60×160 × 2", "700.000đ"],
  ["Thiết kế file in", "500.000đ"],
  ["VAT 8%", "224.000đ"],
];

export function QuotePreview() {
  return (
    <Frame url="inandu.vn/bao-gia" color="#0369a1">
      <div className="pv-row pv-between">
        <p className="pv-h">Báo giá #BG-1128</p>
        <span className="pv-muted">Cty Minh Long</span>
      </div>
      <div className="pv-table">
        {QUOTE_LINES.map(([name, price]) => (
          <div key={name} className="pv-row pv-between"><span>{name}</span><span>{price}</span></div>
        ))}
      </div>
      <div className="pv-row pv-between pv-total">
        <span>Tổng cộng <b>3.024.000đ</b></span>
        <span className="pv-btn">Tải PDF</span>
      </div>
    </Frame>
  );
}

const BOARD = [
  { name: "Cần làm", count: 3, cards: [["Gửi báo giá Minh Long", "Sales", "HN"], ["Kiểm kho cuối tháng", "Kho", "TP"]] },
  { name: "Đang làm", count: 2, cards: [["Lịch đăng bài T12", "MKT", "LA"], ["Hợp đồng vận chuyển", "Sales", "QB"]] },
  { name: "Xong", count: 5, cards: [["Đối soát công nợ T11", "KT", "TL"]] },
];

export function KanbanPreview() {
  return (
    <Frame url="viecnhom.vercel.app" color="#c2410c">
      <div className="pv-board">
        {BOARD.map((column) => (
          <div key={column.name} className="pv-col">
            <p className="pv-col-head">{column.name} <span>{column.count}</span></p>
            {column.cards.map(([title, tag, who]) => (
              <div key={title} className={column.name === "Xong" ? "pv-card is-done" : "pv-card"}>
                <span>{title}</span>
                <span className="pv-row pv-between"><em>{tag}</em><i>{who}</i></span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}
