import Header from '@/components/header';
import Hero from '@/components/hero';
import About from '@/components/about';
import ExperienceSection from '@/components/experience-section';
import ProjectsSection from '@/components/projects-section';
import HackathonSection from '@/components/hackathon-section';
import PublicationsSection from '@/components/publications-section';
import SkillsSection from '@/components/skills-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative">
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" style={{animation: 'float 5s ease-in-out infinite', animationDelay: '1.5s'}}></div>
        </div>
        <Hero />
        <About />
        <ExperienceSection />
        <ProjectsSection />
        <HackathonSection />
        <PublicationsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
