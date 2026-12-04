import { CtaBand } from "@/components/sections/CtaBand";
import { SiteShell } from "@/components/layout/SiteShell";
import { About } from "@/components/features/home/About";
import { GiftSection } from "@/components/features/home/GiftSection";
import { HomeHero } from "@/components/features/home/HomeHero";
import { MessageSection } from "@/components/features/home/MessageSection";
import { PathCards } from "@/components/features/home/PathCards";
import { Quiz } from "@/components/features/home/Quiz";
import { HOME_CTA } from "@/data/home";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("home");

export default function HomePage() {
  return (
    <SiteShell page="home">
      <HomeHero />
      <PathCards />
      <Quiz />
      <GiftSection />
      <About />
      <MessageSection />
      <CtaBand title={HOME_CTA.title} text={HOME_CTA.text} zaloVariant="btn-dark" messengerVariant="btn-light" />
    </SiteShell>
  );
}
