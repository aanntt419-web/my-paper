import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { AboutSection } from "@/components/about-section";
import { ExperienceSection } from "@/components/experience-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-16">
        <HeroSection />
        
        <div id="stats">
          <StatsSection />
        </div>
        
        <div id="about">
          <AboutSection />
        </div>
        
        <div id="experience">
          <ExperienceSection />
        </div>
        
        <div id="contact">
          <ContactSection />
        </div>
        
        <Footer />
      </div>
    </main>
  );
}
