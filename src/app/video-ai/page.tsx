import { CtaBand } from "@/components/sections/CtaBand";
import { MoreLinks } from "@/components/sections/MoreLinks";
import { Offers } from "@/components/sections/Offers";
import { ToolsTable } from "@/components/sections/ToolsTable";
import { SiteShell } from "@/components/layout/SiteShell";
import { CopyrightRules } from "@/components/features/video-ai/CopyrightRules";
import { FaqAndComposer } from "@/components/features/video-ai/FaqAndComposer";
import { Hero } from "@/components/features/video-ai/Hero";
import { Pipeline } from "@/components/features/video-ai/Pipeline";
import { StepPrompts } from "@/components/features/video-ai/StepPrompts";
import { VideoTypes } from "@/components/features/video-ai/VideoTypes";
import { CTA, MORE_LINKS, OFFERS, TOOLS_COLUMNS, TOOLS_ROWS } from "@/data/video-ai";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("video");

export default function VideoAiPage() {
  return (
    <SiteShell page="video">
      <Hero />
      <VideoTypes />
      <Pipeline />
      <Offers eyebrow="Học hoặc thuê" title="Chọn cách phù hợp với bạn" items={OFFERS} />
      <StepPrompts />
      <ToolsTable
        eyebrow="Công cụ"
        eyebrowIcon="sparkle"
        title="Công cụ & chi phí"
        lead="Thử bằng bản free trước. Khi làm đều đặn mới cần trả phí công cụ hình ảnh và giọng đọc."
        alt
        columns={TOOLS_COLUMNS}
        rows={TOOLS_ROWS}
        note="Chi phí tham khảo, có thể thay đổi theo thời điểm và gói của từng nhà cung cấp."
      />
      <CopyrightRules />
      <FaqAndComposer />
      <MoreLinks items={MORE_LINKS} />
      <CtaBand title={CTA.title} text={CTA.text} zaloVariant="btn-dark" messengerVariant="btn-light" />
    </SiteShell>
  );
}
