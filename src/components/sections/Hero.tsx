import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Component, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { SiReact, SiTypescript } from "react-icons/si";
import { HeroScene } from "@/components/three/HeroScene";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SplitChars } from "@/components/ui/SplitChars";
import { profile } from "@/data/profile";
import { useFinePointer, useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { gsap, useGSAP } from "@/lib/gsap";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Soft light that trails the cursor across the hero. */
function PointerGlow({ target }: { target: RefObject<HTMLElement | null> }) {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(-800);
  const y = useMotionValue(-800);
  const springX = useSpring(x, { stiffness: 70, damping: 20 });
  const springY = useSpring(y, { stiffness: 70, damping: 20 });

  useEffect(() => {
    const node = target.current;
    if (!node || !fine || reduced) return;
    const move = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      x.set(event.clientX - rect.left);
      y.set(event.clientY - rect.top);
    };
    node.addEventListener("pointermove", move);
    return () => node.removeEventListener("pointermove", move);
  }, [target, fine, reduced, x, y]);

  if (!fine || reduced) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(101,92,255,0.26),rgba(0,212,255,0.08)_40%,transparent_68%)]"
      style={{ x: springX, y: springY }}
    />
  );
}

/** Lightweight stand-in for the 3D scene on phones, tablets and reduced motion. */
function FloatingBadges() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-float-slow absolute -right-14 top-20 text-accent/[0.13] sm:right-6 sm:text-accent/25">
        <SiReact className="size-52 animate-[art-spin_40s_linear_infinite] sm:size-64" />
      </div>
      <div className="animate-float absolute bottom-24 right-5 rotate-6 lg:hidden text-primary/60 [animation-delay:-2s] sm:right-20">
        <SiTypescript className="size-12 drop-shadow-[0_0_24px_rgba(101,92,255,0.8)] sm:size-20" />
      </div>
    </div>
  );
}

function CodeCard() {
  const string = "text-[#8ee6b0]";
  return (
    <div aria-hidden className="glass animate-float-slow rounded-2xl p-5 shadow-2xl shadow-black/40">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[0.66rem] text-muted">developer.ts</span>
      </div>
      <pre className="font-mono text-[0.74rem] leading-6 text-white/85">
        <code>
          <span className="text-[#b39bff]">const</span> kanchan: <span className="text-accent">Developer</span> = {"{"}
          {"\n  "}role: <span className={string}>"React Native Developer"</span>,{"\n  "}company:{" "}
          <span className={string}>"Sprintofy"</span>,{"\n  "}stack: [<span className={string}>"React"</span>,{" "}
          <span className={string}>"TypeScript"</span>],{"\n"}
          {"}"};
        </code>
      </pre>
    </div>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  // Heavy 3D only on large screens with a mouse.
  const desktop = useMediaQuery("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
  const [webgl] = useState(supportsWebGL);
  const inView = useInView(sectionRef);
  const { linkTo } = useSectionNavigation();
  const show3D = desktop && !reduced && webgl;

  useGSAP(
    () => {
      if (!ready || reduced) return;
      gsap
        .timeline({ delay: 0.5, defaults: { ease: "power4.out" } })
        .from("[data-hero='eyebrow']", { y: 24, opacity: 0, duration: 0.7 })
        .from(
          "[data-hero='title'] [data-char]",
          { yPercent: 125, rotateX: -75, transformPerspective: 700, transformOrigin: "50% 100%", opacity: 0, duration: 1.1, stagger: 0.026 },
          "-=0.45",
        )
        .from("[data-hero='role']", { x: -36, opacity: 0, duration: 0.8 }, "-=1")
        .from("[data-hero='fade']", { y: 32, opacity: 0, duration: 0.8, stagger: 0.09 }, "-=0.75");

      gsap.to(contentRef.current, {
        yPercent: -9,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: sectionRef, dependencies: [ready, reduced], revertOnUpdate: true },
  );

  return (
    <section ref={sectionRef} id="home" tabIndex={-1} aria-label="Introduction" className="relative flex min-h-svh flex-col justify-center overflow-hidden">
      <div aria-hidden className="absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="pointer-fine:animate-drift absolute -left-40 -top-48 size-[38rem] rounded-full bg-primary/30 blur-[140px]" />
        <div className="pointer-fine:animate-drift absolute -right-48 top-1/3 size-[32rem] rounded-full bg-accent/[0.14] blur-[140px] [animation-delay:-8s]" />
        <div className="floor-grid" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink to-transparent" />
      </div>
      <PointerGlow target={sectionRef} />

      {show3D ? (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <SceneBoundary fallback={<FloatingBadges />}>
            <HeroScene started={ready} active={inView} />
          </SceneBoundary>
        </div>
      ) : (
        <FloatingBadges />
      )}

      <div ref={contentRef} className="shell relative pb-20 pt-24 sm:pb-24 lg:pt-28">
        <p
          data-hero="eyebrow"
          className="glass inline-flex items-center gap-3 rounded-full py-2 pl-3.5 pr-4 font-mono text-[0.66rem] uppercase tracking-[0.18em] sm:text-[0.72rem] sm:tracking-[0.22em]"
        >
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent" />
            <span className="relative size-2 rounded-full bg-accent" />
          </span>
          {profile.greeting}
        </p>

        <p data-hero="role" className="mb-3 mt-6 font-serif text-[1.75rem] italic leading-tight text-white/90 sm:text-4xl">
          {profile.heroRole}
        </p>

        <h1
          data-hero="title"
          className="font-display text-[length:clamp(2.7rem,13vw,5rem)] font-bold uppercase leading-[0.93] tracking-[-0.045em] md:text-[length:clamp(4.5rem,10vw,6.4rem)] lg:text-[length:min(7.6vw,14.5vh,7.9rem)]"
        >
          <span className="sr-only">I build modern digital experiences.</span>
          <span aria-hidden="true">
            <span className="block">
              <SplitChars text="I build modern" />
            </span>
            <span className="block">
              <SplitChars text="digital experiences." gradient />
            </span>
          </span>
        </h1>

        <div className="mt-7 grid items-end gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,21.5rem)]">
          <div>
            <p data-hero="fade" className="max-w-lg leading-relaxed text-muted sm:text-lg">
              {profile.heroIntro}
            </p>
            <div data-hero="fade" className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button href="#projects" onClick={linkTo("projects")} label="Explore My Work" icon={<ArrowDownRight aria-hidden className="size-4" />} />
              </Magnetic>
              <Magnetic>
                <ResumeButton />
              </Magnetic>
              <Magnetic>
                <Button href="#contact" onClick={linkTo("contact")} label="Let’s Talk" variant="ghost" icon={<ArrowUpRight aria-hidden className="size-4 text-accent" />} />
              </Magnetic>
            </div>
            <div data-hero="fade" className="mt-7 flex items-center gap-4">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-muted">Connect</span>
              <span aria-hidden className="h-px w-8 bg-white/20" />
              <SocialLinks />
            </div>
          </div>
          <div data-hero="fade" className="hidden xl:block">
            <CodeCard />
          </div>
        </div>
      </div>

      <a
        data-hero="fade"
        href="#about"
        onClick={linkTo("about")}
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted transition-colors hover:text-white sm:flex"
      >
        Scroll
        <span aria-hidden className="relative h-9 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-accent" />
        </span>
      </a>
    </section>
  );
}
