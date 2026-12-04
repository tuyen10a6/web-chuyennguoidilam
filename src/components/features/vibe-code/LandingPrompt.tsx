import { PromptBlock } from "@/components/ui/PromptBlock";
import { SectionHead } from "@/components/ui/SectionHead";
import { LANDING_PROMPT } from "@/data/vibe-code";

export function LandingPrompt() {
  return (
    <section className="section section--alt" id="prompt-landing">
      <div className="wrap">
        <SectionHead
          eyebrow="Prompt mẫu"
          eyebrowIcon="message"
          title="Prompt mẫu tạo landing page đầu tiên"
          lead="Sửa các chỗ trong ngoặc vuông, dán vào Claude, ChatGPT hoặc Cursor. Bạn sẽ có một trang chạy được ngay."
        />
        <PromptBlock label={LANDING_PROMPT.label} text={LANDING_PROMPT.text} tall />
      </div>
    </section>
  );
}
