import WaveBackdrop from '@/components/WaveBackdrop';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Profile from '@/components/Profile';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Extras from '@/components/Extras';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SectionDivider from '@/components/SectionDivider';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-canvas text-ink">
      <WaveBackdrop />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionDivider className="mt-10" />
        </div>
        <Profile />
        <Skills />
        <Experience />
        <Education />
        <Extras />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionDivider className="mt-10" />
        </div>
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
