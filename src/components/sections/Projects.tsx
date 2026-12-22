import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import { ProjectDrawer } from "@/components/projects/ProjectDrawer";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitChars } from "@/components/ui/SplitChars";
import { Tilt } from "@/components/ui/Tilt";
import { projects } from "@/data/projects";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { requestContact } from "@/lib/contactRequest";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/providers/SmoothScroll";
import type { Project } from "@/types";
import { cn } from "@/utils/cn";

const heading = {
  id: "projects-title",
  index: "04",
  eyebrow: "Projects",
  lines: [{ text: "Selected work" }, { text: "& projects.", accent: true }],
};

interface GalleryProps {
  onOpen: (project: Project) => void;
  onAsk: (project: Project) => void;
}

interface ProjectCardProps extends GalleryProps {
  project: Project;
  index: number;
}

function VisualButton({ project, onOpen, className, bleed }: { project: Project; onOpen: () => void; className: string; bleed?: boolean }) {
  return (
    <div className={cn("group glow-border", className)}>
      <ProjectVisual project={project} bleed={bleed} className="rounded-[inherit] border border-white/10" />
      <button
        type="button"
        onClick={onOpen}
        data-cursor-label="View"
        aria-label={`View details for ${project.title}`}
        className="absolute inset-0 z-10 rounded-[inherit]"
      />
    </div>
  );
}

function ProjectInfo({ project, index, onOpen, onAsk, animated }: ProjectCardProps & { animated?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">
        0{index + 1} — {project.category}
      </p>
      <h3
        id={`${project.slug}-title`}
        data-project-title
        className="mt-4 font-display text-[clamp(1.75rem,2.65vw,2.9rem)] font-bold uppercase leading-[1.02] tracking-[-0.03em]"
      >
        {animated ? (
          <>
            <span className="sr-only">{project.title}</span>
            <span aria-hidden="true">
              <SplitChars text={project.title} />
            </span>
          </>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
      <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li key={item} className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <ProjectLinks project={project} onDetails={() => onOpen(project)} onAsk={() => onAsk(project)} />
      </div>
    </div>
  );
}

/** Desktop: the section pins and vertical scrolling drives a horizontal track. */
function HorizontalGallery({ onOpen, onAsk }: GalleryProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [current, setCurrent] = useState(0);
  const { scrollTo } = useSmoothScroll();
  const { linkTo } = useSectionNavigation();

  useGSAP(
    () => {
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!pin || !track) return;
      const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth);
      const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-panel]"));

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          pin: true,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
            const probe = self.progress * distance() + pin.clientWidth * 0.38;
            const reached = panels.filter((panel) => panel.offsetLeft <= probe).length - 1;
            setCurrent(Math.min(Math.max(reached, 0), projects.length));
          },
        },
      });
      triggerRef.current = slide.scrollTrigger ?? null;

      panels.forEach((panel) => {
        const frame = panel.querySelector("[data-frame]");
        if (!frame) return;
        const within = (start: string, end: string) => ({ trigger: panel, containerAnimation: slide, start, end, scrub: true });

        gsap.fromTo(
          frame,
          { scale: 0.82, rotate: 2.5, opacity: 0.35 },
          { scale: 1, rotate: 0, opacity: 1, ease: "none", scrollTrigger: within("left right", "left 40%") },
        );
        gsap.fromTo(
          panel.querySelector("[data-parallax]"),
          { xPercent: -5.5 },
          { xPercent: 5.5, ease: "none", scrollTrigger: within("left right", "right left") },
        );
        gsap.from(panel.querySelectorAll("[data-char]"), {
          yPercent: 120,
          duration: 0.7,
          stagger: 0.016,
          ease: "power4.out",
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left 78%", toggleActions: "play none none reverse" },
        });
      });

      return () => {
        triggerRef.current = null;
      };
    },
    { scope: pinRef },
  );

  const goToPanel = useCallback(
    (panel: HTMLElement) => {
      const trigger = triggerRef.current;
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!trigger || !pin || !track) return;
      const distance = Math.max(1, track.scrollWidth - pin.clientWidth);
      const offset = gsap.utils.clamp(0, distance, panel.offsetLeft - (pin.clientWidth - panel.offsetWidth) / 2);
      scrollTo(trigger.start + (offset / distance) * (trigger.end - trigger.start));
    },
    [scrollTo],
  );

  // Keyboard users: bring the focused panel into view.
  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const panel = target.closest<HTMLElement>("[data-panel]");
    if (!panel || !target.matches(":focus-visible")) return;
    requestAnimationFrame(() => {
      const rect = panel.getBoundingClientRect();
      const pinned = Math.abs(pinRef.current?.getBoundingClientRect().top ?? 1) < 4;
      if (!pinned || rect.left < -4 || rect.right > window.innerWidth + 4) goToPanel(panel);
    });
  };

  return (
    // GSAP adds a pin spacer around the inner element, so React owns this wrapper.
    <div>
      <div ref={pinRef} onFocus={handleFocus} className="relative h-svh overflow-clip">
        <div aria-hidden className="absolute left-1/4 top-1/3 size-[36rem] rounded-full bg-primary/[0.14] blur-[140px]" />
        <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />

        <div
          ref={trackRef}
          className="relative flex h-full w-max items-center gap-[5vw] pb-10 pl-[max(3.5rem,calc((100vw-90rem)/2+3.5rem))] pr-[10vw] pt-20"
        >
          <div data-panel className="w-[min(31rem,38vw)] shrink-0">
            <SectionHeading {...heading} titleClassName="text-[clamp(2.2rem,min(4vw,7vh),4rem)]" />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Mobile apps, business software and websites. Scroll to travel through them, or jump to one.
            </p>
            <ProjectIndex
              onSelect={(index) => {
                const panel = trackRef.current?.querySelectorAll<HTMLElement>("[data-panel]")[index + 1];
                if (panel) goToPanel(panel);
              }}
            />
          </div>

          {projects.map((project, index) => (
            <article
              key={project.slug}
              data-panel
              aria-labelledby={`${project.slug}-title`}
              className="grid h-[min(calc(100svh-11rem),40rem)] w-[min(80vw,75rem)] shrink-0 grid-cols-[1.3fr_1fr] items-center gap-8 xl:gap-14"
            >
              <div data-frame className="h-full min-h-0">
                <Tilt max={7} className="h-full rounded-[2rem]">
                  <VisualButton project={project} onOpen={() => onOpen(project)} className="h-full rounded-[2rem]" bleed />
                </Tilt>
              </div>
              <ProjectInfo project={project} index={index} onOpen={onOpen} onAsk={onAsk} animated />
            </article>
          ))}

          <div data-panel className="w-[min(30rem,40vw)] shrink-0">
            <p className="font-serif text-4xl italic text-muted">Have something in mind?</p>
            <p className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold uppercase leading-none tracking-[-0.04em]">
              Let’s build <span className="text-gradient">it.</span>
            </p>
            <Magnetic className="mt-8">
              <Button href="#contact" onClick={linkTo("contact")} label="Start a conversation" icon={<ArrowUpRight aria-hidden className="size-4" />} />
            </Magnetic>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-5">
          <div className="shell flex items-center gap-5 font-mono text-xs text-muted">
            <span className="tabular-nums">
              <span className="text-white">{String(current).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")}
            </span>
            <div aria-hidden className="h-px flex-1 bg-white/10">
              <div ref={barRef} className="h-full origin-left bg-linear-to-r from-primary to-accent" style={{ transform: "scaleX(0)" }} />
            </div>
            <span className="uppercase tracking-[0.25em]">Scroll to explore</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phones, tablets and reduced motion: a simple vertical sequence. */
function StackedGallery({ onOpen, onAsk }: GalleryProps) {
  return (
    <div className="shell py-24 md:py-32">
      <SectionHeading {...heading} />
      <p className="mt-5 max-w-md leading-relaxed text-muted">Mobile apps, business software and websites.</p>
      <div className="mt-14 space-y-20">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <article aria-labelledby={`${project.slug}-title`} className="grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
              <VisualButton
                project={project}
                onOpen={() => onOpen(project)}
                className={cn("aspect-[10/9] rounded-[1.75rem]", index % 2 === 1 && "md:order-2")}
              />
              <ProjectInfo project={project} index={index} onOpen={onOpen} onAsk={onAsk} />
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const reduced = usePrefersReducedMotion();
  const roomy = useMediaQuery("(min-width: 1024px) and (min-height: 620px)");
  const horizontal = roomy && !reduced;
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const { goTo } = useSectionNavigation();

  const askAbout = useCallback(
    (project: Project) => {
      requestContact(`About ${project.title}`);
      goTo("contact");
    },
    [goTo],
  );

  // Switching layouts changes the page height, so re-measure the triggers.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [horizontal]);

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="relative">
      {horizontal ? <HorizontalGallery onOpen={setSelected} onAsk={askAbout} /> : <StackedGallery onOpen={setSelected} onAsk={askAbout} />}
      <ProjectDrawer project={selected} onClose={close} onAsk={askAbout} />
    </section>
  );
}
