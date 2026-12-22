import { useRef } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, milestones, monthsAtCompany } from "@/data/experience";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (reduced || !section) return;
      const scrub = () => ({ trigger: timelineRef.current, start: "top 62%", end: "bottom 62%", scrub: 0.6 });
      gsap.fromTo("[data-progress]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scrub() });
      gsap.fromTo("[data-progress-dot]", { top: "0%" }, { top: "100%", ease: "none", scrollTrigger: scrub() });

      section.querySelectorAll<HTMLElement>("[data-milestone]").forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 62%",
          onEnter: () => item.setAttribute("data-active", "true"),
          onLeaveBack: () => item.setAttribute("data-active", "false"),
        });
        gsap.from(item.querySelector("[data-card]"), {
          opacity: 0,
          x: 64,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 86%", once: true },
        });
      });
    },
    { scope: sectionRef, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section ref={sectionRef} id="experience" tabIndex={-1} aria-labelledby="experience-title" className="relative py-24 md:py-36">
      <div aria-hidden className="absolute -right-48 top-1/3 size-[30rem] rounded-full bg-accent/10 blur-[130px]" />
      <div className="shell relative">
        <SectionHeading
          id="experience-title"
          index="03"
          eyebrow="Experience"
          lines={[{ text: "My professional" }, { text: "journey.", accent: true }]}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,23rem)_1fr] lg:gap-20">
          <div>
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="glass relative overflow-hidden rounded-[2rem] p-8">
                  <div aria-hidden className="absolute -right-24 -top-24 size-60 rounded-full bg-primary/35 blur-3xl" />
                  <p className="eyebrow relative">Currently</p>
                  <h3 className="relative mt-4 font-display text-4xl font-bold">{experience.company}</h3>
                  <p className="relative mt-2 text-lg text-white/90">{experience.role}</p>
                  <p className="relative mt-1 font-mono text-sm text-muted">
                    <time dateTime="2025-06">{experience.startLabel}</time> — Present
                  </p>
                  <div className="relative mt-8 flex items-end gap-3 border-t border-white/10 pt-6">
                    <span className="text-gradient font-display text-7xl font-bold leading-none tabular-nums">
                      <CountUp value={monthsAtCompany()} />
                    </span>
                    <span className="pb-1 text-sm leading-snug text-muted">
                      months and
                      <br />
                      counting
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div ref={timelineRef} className="relative">
            <span aria-hidden className="absolute bottom-0 left-[1.35rem] top-0 w-px bg-white/10" />
            <span
              aria-hidden
              data-progress
              className="absolute bottom-0 left-[1.35rem] top-0 w-px origin-top bg-linear-to-b from-primary to-accent shadow-[0_0_18px_2px_rgba(0,212,255,0.55)]"
            />
            <span
              aria-hidden
              data-progress-dot
              className="absolute left-[1.375rem] top-full z-10 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_22px_7px_rgba(0,212,255,0.7)]"
            />
            <ol>
              {milestones.map((milestone) => {
                const Icon = milestone.icon;
                return (
                  <li
                    key={milestone.id}
                    data-milestone
                    data-active={reduced ? "true" : "false"}
                    className="group relative pb-8 pl-16 last:pb-0 sm:pl-20"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-4 flex size-11 items-center justify-center rounded-full border border-white/15 bg-ink text-muted transition-all duration-500 group-data-[active=true]:border-accent group-data-[active=true]:text-accent group-data-[active=true]:shadow-[0_0_28px_rgba(0,212,255,0.5)]"
                    >
                      <Icon className="size-[1.1rem]" />
                    </span>
                    <div data-card>
                      <div className="glass rounded-3xl p-6 transition-colors duration-500 group-data-[active=true]:border-primary/50 sm:p-7">
                        <p className="font-mono text-[0.68rem] uppercase tracking-[0.25em] text-accent">{milestone.marker}</p>
                        <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">{milestone.title}</h3>
                        <ul className="mt-3 space-y-1.5 text-muted">
                          {milestone.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
