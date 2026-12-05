import { FaqComposer } from "@/components/features/ai-van-phong/FaqComposer";
import { Hero } from "@/components/features/ai-van-phong/Hero";
import { Roadmap } from "@/components/features/ai-van-phong/Roadmap";
import { SafetyRules } from "@/components/features/ai-van-phong/SafetyRules";
import { TaskPrompts } from "@/components/features/ai-van-phong/TaskPrompts";
import { Timeline } from "@/components/features/ai-van-phong/Timeline";
import { CtaBand } from "@/components/sections/CtaBand";
import { MoreLinks } from "@/components/sections/MoreLinks";
import { Offers } from "@/components/sections/Offers";
import { ToolsTable } from "@/components/sections/ToolsTable";
import { SiteShell } from "@/components/layout/SiteShell";
import { CTA, MORE_LINKS, OFFERS, TOOL_COLUMNS, TOOL_ROWS } from "@/data/ai-van-phong";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("ai");

export default function AiVanPhongPage() {
  return (
    <SiteShell page="ai">
      <Hero />
      <Timeline />
      <TaskPrompts />
      <Offers eyebrow="Học hoặc thuê" title="Chọn cách phù hợp với bạn" items={OFFERS} />
      <ToolsTable
        eyebrow="Công cụ"
        eyebrowIcon="sparkle"
        title="Công cụ nên dùng"
        lead="Không cần dùng hết. Chọn 1 công cụ chính, thêm công cụ khác khi thật sự cần."
        columns={TOOL_COLUMNS}
        rows={TOOL_ROWS}
        note="Thông tin tham khảo, chính sách miễn phí và giá của từng công cụ có thể thay đổi."
      />
      <SafetyRules />
      <Roadmap />
      <FaqComposer />
      <MoreLinks items={MORE_LINKS} />
      <CtaBand title={CTA.title} text={CTA.text} zaloVariant="btn-light" messengerVariant="btn-outline-light" />
    </SiteShell>
  );
}
