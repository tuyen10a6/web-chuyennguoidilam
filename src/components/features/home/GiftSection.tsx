import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";
import { HOME_GIFT_ITEMS } from "@/data/home";

export function GiftSection() {
  return (
    <section className="section" id="qua">
      <div className="wrap gift">
        <div className="reveal" style={{ display: "grid", gap: "16px" }}>
          <span className="eyebrow"><Icon name="gift" />Quà free</span>
          <h2>Bộ quà khởi động cho người mới</h2>
          <p className="price-zero">0đ</p>
          <p className="lead">Không cần mua gì. Nhắn Zalo một câu, mình gửi bộ quà để bạn bắt đầu ngay tối nay.</p>
          <div className="btn-row">
            <ContactLink kind="zalo" className="btn btn-primary"><Icon name="zalo" />Nhận quà qua Zalo</ContactLink>
          </div>
        </div>
        <ul className="gift-list reveal">
          {HOME_GIFT_ITEMS.map((item) => (
            <li key={item.title} className={item.pathClass}>
              <span className="icon-badge"><Icon name={item.icon} /></span>
              <div><strong>{item.title}</strong><span>{item.text}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
