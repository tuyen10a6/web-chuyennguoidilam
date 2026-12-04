import Link from "next/link";
import { ContactLink } from "@/components/ui/ContactLink";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { Icon } from "@/components/ui/Icon";
import { CONTACT } from "@/data/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>Chuyện người trẻ đi làm, tiền bạc và tự học công nghệ để bứt phá.</p>
          </div>
          <div>
            <h2>Hướng học</h2>
            <ul className="footer-links">
              <li><Link href="/ai-van-phong">AI cho dân văn phòng</Link></li>
              <li><Link href="/vibe-code">Vibe code</Link></li>
              <li><Link href="/video-ai">Làm video AI</Link></li>
            </ul>
          </div>
          <div>
            <h2>Liên hệ</h2>
            <ul className="footer-links">
              <li>
                <ContactLink kind="zalo">
                  <Icon name="zalo" />
                  <span>Zalo: <span data-zalo-number="">{CONTACT.zalo}</span></span>
                </ContactLink>
              </li>
              <li>
                <ContactLink kind="page">
                  <Icon name="facebook" />
                  <span>Fanpage Chuyện Người Đi Làm</span>
                </ContactLink>
              </li>
              <li>
                <ContactLink kind="messenger">
                  <Icon name="messenger" />
                  <span>Messenger</span>
                </ContactLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© <CurrentYear /> Chuyện Người Đi Làm.</div>
      </div>
    </footer>
  );
}
