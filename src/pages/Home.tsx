import Topbar from '@/components/Topbar';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useProjects } from '@/hooks/useProjects';

export default function Home() {
  const { projects, loading } = useProjects({ onlyPublished: true });

  return (
    <div className="frame">
      <Topbar />
      <Nav />
      <Hero projectCount={projects.length} />
      <About />
      <Work projects={projects} loading={loading} />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
}
