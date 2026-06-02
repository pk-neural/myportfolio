import ParticleBackground from "./components/ParticleBackground";
import LenisScroll from "./components/LenisScroll";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import AchievementsSection from "./components/AchievementsSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import JourneySection from "./components/JourneySection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";
import HireMeModal from "./components/HireMeModal";
import ScrollIndicator from "./components/ScrollIndicator";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#020408] overflow-x-hidden">
      {/* Smooth scroll initializer */}
      <LenisScroll />

      {/* Premium Glassmorphic Hire Me Modal Overlay */}
      <HireMeModal />

      {/* Fixed ambient background */}
      <ParticleBackground />

      {/* Global ambient blobs (fixed) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #1d4ed8 0%, transparent 70%)" }} />
        <div className="absolute top-[40%] right-[-200px] w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-100px] left-[30%] w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #0891b2 0%, transparent 70%)" }} />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Sections with Standalone Cinematic Chapter Divider Scroll Indicators */}
      <div className="relative z-10">
        <HeroSection />
        <ScrollIndicator text="Continue Exploring" />
        
        <AboutSection />
        <ScrollIndicator text="Achievements Ahead" />
        
        <AchievementsSection />
        <ScrollIndicator text="Explore My Skills" />
        
        <SkillsSection />
        <ScrollIndicator text="View Projects" />
        
        <ProjectsSection />
        <ScrollIndicator text="Follow The Journey" />
        
        <JourneySection />
        <ScrollIndicator text="Credentials & Learning" />
        
        <CertificationsSection />
        <ScrollIndicator text="Get In Touch" />
        
        <ContactSection />
      </div>
    </main>
  );
}
