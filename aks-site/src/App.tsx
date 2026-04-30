import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Counters } from "@/components/Counters";
import { Timeline } from "@/components/Timeline";
import { Expertise } from "@/components/Expertise";
import { Vision } from "@/components/Vision";
import { Media } from "@/components/Media";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function App() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Counters />
      <Timeline />
      <Expertise />
      <Vision />
      <Media />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
