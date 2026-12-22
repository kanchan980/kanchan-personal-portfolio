import { motion } from "framer-motion";
import { Briefcase, Compass, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { education } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/gsap";

const entries = [
  {
    marker: String(education.year),
    title: education.degree,
    subtitle: `${education.college} · ${education.university}`,
    text: "Completed a Bachelor of Technology in Computer Science Engineering.",
    icon: GraduationCap,
  },
  {
    marker: experience.startLabel,
    title: "Learning in practice",
    subtitle: `${experience.role} at ${experience.company}`,
    text: "Putting that foundation to work in mobile application development.",
    icon: Briefcase,
  },
  {
    marker: "Ongoing",
    title: "Continuous learning",
    subtitle: "New tools and technologies",
    text: "Exploring new technologies and improving my development skills.",
    icon: Compass,
  },
];

export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const scrub = () => ({ trigger: timelineRef.current, start: "top 82%", end: "bottom 68%", scrub: 0.6 });
      gsap.fromTo("[data-line-x]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: scrub() });
      gsap.fromTo("[data-line-y]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scrub() });
    },
    { scope: timelineRef, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section id="education" tabIndex={-1} aria-labelledby="education-title" className="relative py-24 md:py-36">
      <div className="shell">
        <SectionHeading
          id="education-title"
          index="05"
          eyebrow="Education"
          lines={[{ text: "Education" }, { text: "& learning.", accent: true }]}
        />

        <div ref={timelineRef} className="relative mt-16">
          <span aria-hidden data-line-x className="absolute inset-x-0 top-6 hidden h-px origin-left bg-linear-to-r from-primary via-accent to-transparent md:block" />
          <span aria-hidden data-line-y className="absolute bottom-0 left-6 top-0 w-px origin-top bg-linear-to-b from-primary via-accent to-transparent md:hidden" />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
            {entries.map((entry, index) => {
              const Icon = entry.icon;
              return (
                <motion.li
                  key={entry.marker}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-[4.5rem] md:pl-0"
                >
                  <span className="absolute left-0 top-0 flex size-12 items-center justify-center rounded-full border border-white/15 bg-ink text-accent md:relative">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent md:mt-7">{entry.marker}</p>
                  <h3 className="mt-3 font-display text-xl font-bold leading-snug sm:text-2xl">{entry.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-white/85">{entry.subtitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{entry.text}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
