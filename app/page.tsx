import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Results from "@/components/Results";
import About from "@/components/About";
import Bonus from "@/components/Bonus";
import Courses from "@/components/Courses";
import Trainers from "@/components/Trainers";
import StudentVideos from "@/components/StudentVideos";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/ui/reveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <Hero />

      <Reveal width="100%">
        <Results />
      </Reveal>

      <Reveal width="100%">
        <About />
      </Reveal>

      <Reveal width="100%">
        <Courses />
      </Reveal>

      <Reveal width="100%">
        <Bonus />
      </Reveal>

      <Reveal width="100%">
        <Pricing />
      </Reveal>

      <Reveal width="100%">
        <Trainers />
      </Reveal>

      <Reveal width="100%">
        <StudentVideos />
      </Reveal>

      <Reveal width="100%">
        <Testimonials />
      </Reveal>

      <Reveal width="100%">
        <Contact />
      </Reveal>

      <Reveal width="100%">
        <FinalCTA />
      </Reveal>

      <Footer />
    </main>
  );
}
