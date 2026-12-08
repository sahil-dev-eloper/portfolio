import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { GitHubOverviewSection } from '../components/GitHubOverviewSection';
import { HeroSection } from '../components/HeroSection';
import { ProjectsDashboard } from '../components/ProjectsDashboard';
import { SkillsSection } from '../components/SkillsSection';
import { VillageDivider } from '../components/village/VillageUI';

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <main>
      <HeroSection />
      <VillageDivider />
      <AboutSection />
      <VillageDivider />
      <GitHubOverviewSection />
      <VillageDivider />
      <SkillsSection />
      <VillageDivider />
      <ProjectsDashboard />
      <VillageDivider />
      <ExperienceSection />
      <VillageDivider />
      <ContactSection />
    </main>
  );
}
