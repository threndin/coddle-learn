import { CommunitySection } from "@/components/landing/community-section";
import { LearningFaq } from "@/components/landing/learning-faq";
import { ProjectShowcase } from "@/components/landing/project-showcase";
import { Hero } from "@/components/landing/hero";
import { LearningLoop } from "@/components/landing/learning-loop";
import { Marquee } from "@/components/landing/marquee";
import { OpenSource } from "@/components/landing/open-source";
import { PathsShowcase } from "@/components/landing/paths-showcase";
import { PlatformBoard } from "@/components/landing/platform-board";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="sr-only z-[60] rounded-lg bg-white p-3 text-brand focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <Marquee />
        <LearningLoop />
        <PlatformBoard />
        <PathsShowcase />
        <ProjectShowcase />
        <CommunitySection />
        <LearningFaq />
        <OpenSource />
      </main>
      <SiteFooter />
    </>
  );
}
