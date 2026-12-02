import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
import { HeroSection } from "@/components/home/hero-section";
import { HobbiesSection } from "@/components/home/hobbies-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { TimelineSection } from "@/components/home/timeline-section";
import { PageTransition } from "@/components/motion/page-transition";

export default function Home() {
  return (
    <PageTransition>
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <HobbiesSection />
        <TimelineSection />
        <ContactSection />
      </main>
    </PageTransition>
  );
}
