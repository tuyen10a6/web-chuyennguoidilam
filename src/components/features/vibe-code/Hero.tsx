import Link from "next/link";
import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";

const MENU = [
  { name: "Thịt nướng", price: "25k", filling: "#c8643c" },
  { name: "Pate trứng", price: "20k", filling: "#e7b443" },
  { name: "Gà xé", price: "25k", filling: "#d98b4a" },
];

/** Small bánh mì drawing for the sample shop's menu cards. */
function Loaf({ filling }: { filling: string }) {
  return (
    <svg viewBox="0 0 64 32" className="shop-loaf" aria-hidden="true" focusable="false">
      <path d="M6 18C6 9 20 5 32 5s26 4 26 13c0 5-6 9-26 9S6 23 6 18z" fill="#e9a65b" />
      <path d="M10 18c6 3 14 4 22 4s16-1 22-4" stroke={filling} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M12 19c6 2 13 3 20 3" stroke="#5fb36a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M20 10l4-3M30 9l4-3M40 10l4-3" stroke="#c9813a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-head">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Trang chủ</Link></li>
                <li><span aria-current="page">Vibe code</span></li>
              </ol>
            </nav>
            <span className="eyebrow"><Icon name="code" />Vibe code</span>
            <h1>Tự làm website, web app cho chính bạn hoặc công ty, không cần biết code</h1>
          </div>
          <div className="hero-body">
            <p className="lead">Vibe code là cách bạn mô tả bằng tiếng Việt và để AI viết code. Bạn đóng vai người chủ sản phẩm: nói AI làm gì, kiểm tra và sửa cho tới khi ưng.</p>
            <div className="btn-row">
              <ContactLink kind="zalo" className="btn btn-primary"><Icon name="gift" />Nhận checklist free</ContactLink>
              <a className="btn btn-ghost" href="#san-pham">Xem sản phẩm mẫu</a>
            </div>
          </div>
          <div className="hero-media">
            <div className="split-window" role="img" aria-label="Minh họa: bên trái là khung chat với câu lệnh tiếng Việt, bên phải là trang web bán hàng AI vừa tạo xong">
              <div className="win-bar"><i></i><i></i><i></i><span>banh-mi-co-ba.vercel.app</span></div>
              <div className="win-body">
                <div className="win-chat">
                  <span className="who">Bạn</span>
                  <p className="bubble me">Làm cho mình trang bán bánh mì online, màu xanh lá, có nút đặt hàng qua Zalo.</p>
                  <span className="who">AI</span>
                  <p className="bubble">Xong bản đầu tiên. Bạn xem thử, muốn đổi gì cứ nói nhé.</p>
                  <span className="typing">&gt; index.html · style.css</span>
                </div>
                <div className="win-site">
                  <span className="mock-site-label"><Icon name="globe" />Trang thành phẩm</span>
                  <div className="shop">
                    <div className="shop-nav">
                      <strong>🥖 Bánh Mì Cô Ba</strong>
                      <span>Thực đơn</span>
                    </div>
                    <div className="shop-hero">
                      <p className="shop-title">Bánh mì nóng giòn, giao tận nơi</p>
                      <p className="shop-sub">Nướng mỗi sáng · Giao trong 30 phút</p>
                      <span className="shop-btn"><Icon name="zalo" />Đặt qua Zalo</span>
                    </div>
                    <div className="shop-menu">
                      {MENU.map((item) => (
                        <div key={item.name} className="shop-item">
                          <Loaf filling={item.filling} />
                          <span className="shop-name">{item.name}</span>
                          <span className="shop-price">{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <p className="shop-foot">Mở cửa 6:00 – 21:00 · 12 Lê Lợi, Q.1</p>
                  </div>
                </div>
                <span className="win-arrow"><Icon name="arrow" /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
