import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ParticleField } from "@/components/layout/ParticleField";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { sectionIds } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { ScrollTrigger } from "@/lib/gsap";
import { SmoothScrollProvider } from "@/providers/SmoothScroll";
import { ToastProvider } from "@/providers/Toast";
import type { SectionId } from "@/types";

function Portfolio() {
  const [ready, setReady] = useState(false);
  const reveal = useCallback(() => setReady(true), []);
  const active = useActiveSection(sectionIds);
  const { goTo } = useSectionNavigation();

  // Once the preloader lifts, measure the triggers and honour a deep link (#projects).
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const hash = window.location.hash.slice(1) as SectionId;
      if (sectionIds.includes(hash)) goTo(hash);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [ready, goTo]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>
      <Preloader onReveal={reveal} />
      <ScrollProgress />
      <Navbar active={active} ready={ready} />
      <ParticleField />
      <CustomCursor />
      <div aria-hidden className="noise" />

      <main id="main" tabIndex={-1} className="relative z-10">
        <Hero ready={ready} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <ToastProvider>
          <Portfolio />
        </ToastProvider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
