import { Faq } from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui/SectionHead";
import { MessageComposer } from "@/components/sections/MessageComposer";
import { COMPOSER_OPTIONS, FAQ_ITEMS } from "@/data/video-ai";

export function FaqAndComposer() {
  return (
    <section className="section" id="nhan-tin">
      <div className="wrap">
        <SectionHead title="Câu hỏi hay gặp" />
        <Faq items={FAQ_ITEMS} />
        <SectionHead
          spaced
          eyebrow="Nhắn cho mình"
          eyebrowIcon="message"
          title="Soạn sẵn tin nhắn, bấm là gửi"
        />
        <MessageComposer pageName="Làm video AI" selectId="need-video" options={COMPOSER_OPTIONS} />
      </div>
    </section>
  );
}
