import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <SiteShell page="home">
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">404</span>
            <h1>Không tìm thấy trang</h1>
            <p className="lead">Trang bạn tìm không tồn tại hoặc đã đổi địa chỉ.</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn-primary" href="/">Về trang chủ<Icon name="arrow" /></Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
