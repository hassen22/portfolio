import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { inject } from '@vercel/analytics';
import { Starfield } from './components/Starfield';
export function App() {
  inject();
  return <div className="bg-background text-foreground min-h-screen w-full relative">
    <Starfield />
    <Header />
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </main>
    <Footer />
  </div>;
}