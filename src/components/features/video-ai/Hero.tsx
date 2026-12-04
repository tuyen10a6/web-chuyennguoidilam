import Link from "next/link";
import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";

const TRACKS = [
  { className: "track t1", label: "Kịch bản", widths: ["100%"] },
  { className: "track t2", label: "Giọng đọc", widths: ["30%", "42%", "24%"] },
  { className: "track t3", label: "Hình ảnh", widths: ["18%", "16%", "20%", "14%", "26%"] },
  { className: "track t4", label: "Nhạc", widths: ["100%"] },
  { className: "track t5", label: "Phụ đề", widths: ["12%", "20%", "14%", "22%", "16%"] },
];

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-head">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Trang chủ</Link></li>
                <li><span aria-current="page">Làm video AI</span></li>
              </ol>
            </nav>
            <span className="eyebrow"><Icon name="video" />Video AI</span>
            <h1>Làm video AI kể chuyện, không cần quay mặt, không cần studio</h1>
          </div>
          <div className="hero-body">
            <p className="lead">Từ một ý tưởng, AI giúp bạn viết kịch bản có cảm xúc, đọc giọng tự nhiên, tạo hình ảnh và dựng thành video cho Reels, TikTok, YouTube.</p>
            <div className="btn-row">
              <ContactLink kind="zalo" className="btn btn-primary"><Icon name="gift" />Nhận mẫu kịch bản free</ContactLink>
              <a className="btn btn-ghost" href="#quy-trinh">Xem quy trình</a>
            </div>
          </div>
          <div className="hero-media">
            <div
              className="video-art"
              role="img"
              aria-label="Minh họa khung điện thoại dọc 9:16 đang chiếu một cảnh video có phụ đề, bên cạnh là timeline dựng phim gồm 5 track: kịch bản, giọng đọc, hình ảnh, nhạc, phụ đề"
            >
              <div className="phone">
                <div className="phone-screen">
                  <svg viewBox="0 0 90 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <circle cx="62" cy="46" r="14" fill="#fff3c4" opacity=".9" />
                    <path d="M0 96l14-10 10 6 12-14 14 10 10-8 14 12 16-6v74H0z" fill="#5b2a48" opacity=".55" />
                    <path d="M0 112h90v48H0z" fill="#2a1424" opacity=".7" />
                    <rect x="10" y="64" width="8" height="48" fill="#3b1d33" opacity=".7" />
                    <rect x="20" y="72" width="10" height="40" fill="#3b1d33" opacity=".6" />
                    <rect x="72" y="58" width="9" height="54" fill="#3b1d33" opacity=".7" />
                    <circle cx="45" cy="88" r="6" fill="#1d1b26" />
                    <path d="M36 112c0-12 4-17 9-17s9 5 9 17z" fill="#1d1b26" />
                  </svg>
                  <div className="phone-top"><span>Reels</span><span>0:12</span></div>
                  <p className="phone-sub">Ba năm đi làm, mình vẫn <mark>chưa dám</mark> nghĩ tới chuyện mua nhà...</p>
                </div>
              </div>
              <div className="edit-timeline">
                <div className="tl-head"><span>timeline</span><span>00:60</span></div>
                {TRACKS.map((track) => (
                  <div key={track.label} className={track.className}>
                    <span>{track.label}</span>
                    <div className="lane">
                      {track.widths.map((width) => (
                        <i key={width} style={{ width }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
