import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AmbientCursor } from './components/AmbientCursor';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { LoadingCurtain } from './components/LoadingCurtain';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#514B42]">
        <LoadingCurtain />
        <AmbientCursor />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CredentialsSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
