import { CtaBand } from "@/components/sections/CtaBand";
import { MoreLinks } from "@/components/sections/MoreLinks";
import { ToolsTable } from "@/components/sections/ToolsTable";
import { SiteShell } from "@/components/layout/SiteShell";
import { Compare } from "@/components/features/vibe-code/Compare";
import { FaqComposer } from "@/components/features/vibe-code/FaqComposer";
import { Hero } from "@/components/features/vibe-code/Hero";
import { LandingPrompt } from "@/components/features/vibe-code/LandingPrompt";
import { ProductTabs } from "@/components/features/vibe-code/ProductTabs";
import { Stepper } from "@/components/features/vibe-code/Stepper";
import { ThreeSteps } from "@/components/features/vibe-code/ThreeSteps";
import { buildPageMetadata } from "@/lib/metadata";
import { CTA, MORE_LINKS, TOOLS_COLUMNS, TOOLS_ROWS } from "@/data/vibe-code";

export const metadata = buildPageMetadata("vibe");

export default function VibeCodePage() {
  return (
    <SiteShell page="vibe">
      <Hero />
      <ThreeSteps />
      <ProductTabs />
      <Compare />
      <Stepper />
      <LandingPrompt />
      <ToolsTable
        eyebrow="Công cụ"
        eyebrowIcon="sparkle"
        title="Công cụ & chi phí"
        lead="Bắt đầu được với 0đ. Chỉ trả phí khi bạn làm nhiều và thấy thật sự cần."
        columns={TOOLS_COLUMNS}
        rows={TOOLS_ROWS}
        note="Chi phí tham khảo, có thể thay đổi theo thời điểm và nhà cung cấp."
      />
      <FaqComposer />
      <MoreLinks items={MORE_LINKS} />
      <CtaBand
        title={CTA.title}
        text={CTA.text}
        zaloVariant="btn-dark"
        messengerVariant="btn-light"
      />
    </SiteShell>
  );
}
