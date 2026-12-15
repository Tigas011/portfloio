import { NetworkBackdrop } from "@/components/interactive/NetworkBackdrop";
import { ControlMotion } from "@/components/interactive/ControlMotion";
import { HeroSection } from "@/components/sections/HeroSection";
import { DriveAuditFeature } from "@/components/sections/DriveAuditFeature";
import { AboutSection } from "@/components/sections/AboutSection";
import { DomainsSection } from "@/components/sections/DomainsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechLabSection } from "@/components/sections/TechLabSection";
import { StudiesSection } from "@/components/sections/StudiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SignalLines } from "@/components/interactive/SignalLines";

export default function HomePage() {
  return (
    <main>
      <NetworkBackdrop />
      <ControlMotion />
      <div className="field-cover">
        <HeroSection />
        <SignalLines route="crossing" />
        <DriveAuditFeature />
      </div>
      <ProjectsSection />
      <SignalLines route="loop" />
      <div className="chapter">
        <ExperienceSection />
        <AboutSection />
        <details className="technical-index">
          <summary>Consultar áreas de atuação</summary>
          <DomainsSection />
        </details>
      </div>
      <SignalLines route="return" />
      <div className="chapter chapter-right">
        <SkillsSection />
      </div>
      <TechLabSection />
      <StudiesSection />
      <SignalLines route="crossing" />
      <div className="chapter">
        <ContactSection />
      </div>
    </main>
  );
}
