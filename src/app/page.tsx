import { PageHeader } from '@/components/layout/page-header';
import { PageFooter } from '@/components/layout/page-footer';
import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { EducationSection } from '@/components/sections/education-section';
import { CertificationsSection } from '@/components/sections/certifications-section';
import { ContactSection } from '@/components/sections/contact-section';
import { InternshipsSection } from '@/components/sections/internships-section';

export default function Home() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <PageHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <InternshipsSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <PageFooter />
    </div>
  );
}