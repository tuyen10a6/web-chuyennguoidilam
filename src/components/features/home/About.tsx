import { LogoMark } from "@/components/ui/LogoMark";

export function About() {
  return (
    <section className="section section--alt">
      <div className="wrap about">
        <div className="about-avatar" role="img" aria-label="Logo kênh Chuyện Người Đi Làm">
          <LogoMark />
        </div>
        <div className="about-text reveal">
          <span className="eyebrow">Về mình</span>
          <h2>Người làm IT thực chiến, giúp bạn làm việc nhanh hơn với AI</h2>
          <p>Mình có nhiều năm kinh nghiệm thực chiến IT, quen với việc làm ra sản phẩm chạy thật cho người dùng thật. AI giờ là công cụ mình dùng hằng ngày: viết code, làm tài liệu, xử lý số liệu, tự động hóa việc lặp lại.</p>
          <p>Mình thấy nhiều người đi làm mất hàng giờ mỗi ngày cho email, báo cáo, Excel, trong khi AI làm được phần lớn. Cái thiếu không phải công cụ, mà là cách dùng cho đúng việc.</p>
          <p>Ở đây mình chia sẻ lại những cách mình đang dùng thật, bỏ bớt thuật ngữ, kèm cả những lỗi hay gặp, để bạn áp dụng được ngay vào việc của mình.</p>
        </div>
      </div>
    </section>
  );
}
