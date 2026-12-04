import { Faq } from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui/SectionHead";
import { MessageComposer } from "@/components/sections/MessageComposer";
import { COMPOSER_OPTIONS, FAQ_ITEMS } from "@/data/ai-van-phong";

export function FaqComposer() {
  return (
    <section className="section" id="nhan-tin">
      <div className="wrap">
        <SectionHead title="Câu hỏi hay gặp" />
        <Faq items={FAQ_ITEMS} />
        <SectionHead
          eyebrow="Nhắn cho mình"
          eyebrowIcon="message"
          title="Soạn sẵn tin nhắn, bấm là gửi"
          spaced
        />
        <MessageComposer pageName="AI cho dân văn phòng" selectId="need-ai" options={COMPOSER_OPTIONS} />
      </div>
    </section>
  );
}
