import { Faq } from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui/SectionHead";
import { MessageComposer } from "@/components/sections/MessageComposer";
import { HOME_COMPOSER_OPTIONS, HOME_FAQ } from "@/data/home";

export function MessageSection() {
  return (
    <section className="section" id="nhan-tin">
      <div className="wrap">
        <SectionHead
          eyebrow="Nhắn cho mình"
          eyebrowIcon="message"
          title="Soạn sẵn tin nhắn, bấm là gửi"
          lead="Chọn điều bạn cần, mình soạn sẵn câu nhắn. Bấm nút để copy và mở Zalo hoặc Messenger."
        />
        <MessageComposer pageName="Trang chủ" selectId="need-home" options={HOME_COMPOSER_OPTIONS} />
        <SectionHead title="Câu hỏi hay gặp" spaced />
        <Faq items={HOME_FAQ} />
      </div>
    </section>
  );
}
