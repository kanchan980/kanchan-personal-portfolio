import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useRef } from "react";
import { SiReact, SiTypescript } from "react-icons/si";
import workspace from "@/assets/images/developer-workspace.webp";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { ScrubText } from "@/components/ui/ScrubText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, monthsAtCompany } from "@/data/experience";
import { education, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { allSkills } from "@/data/skills";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/gsap";

export function About() {
  const figureRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  // Every figure is derived from the content on this page.
  const stats = [
    { value: projects.length, label: "Featured projects" },
    { value: projects.filter((project) => project.platform === "Mobile app").length, label: "React Native apps" },
    { value: allSkills.length, label: "Technologies I work with" },
    { value: monthsAtCompany(), label: `Months at ${experience.company}` },
  ];

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(
        "[data-parallax-image]",
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: frameRef.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.fromTo(
        frameRef.current,
        { clipPath: "inset(18% 16% 18% 16% round 2rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 2rem)",
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: { trigger: figureRef.current, start: "top 80%", once: true },
        },
      );
    },
    { scope: figureRef, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="relative py-24 md:py-36">
      <div className="shell">
        <SectionHeading id="about-title" index="01" eyebrow="About me" lines={[{ text: "A little" }, { text: "about me.", accent: true }]} />

        <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ScrubText
              text={profile.about.lead}
              className="font-display text-[clamp(1.5rem,2.8vw,2.45rem)] font-medium leading-[1.3] tracking-[-0.02em]"
            />
            <div className="mt-9 grid gap-6 leading-relaxed text-muted md:grid-cols-2">
              {profile.about.body.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.12}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10">
              <div className="glass flex items-start gap-5 rounded-3xl p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-accent">
                  <GraduationCap aria-hidden className="size-6" />
                </span>
                <div>
                  <p className="eyebrow">Education · {education.year}</p>
                  <h3 className="mt-2 font-display text-lg font-bold">{education.degree}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {education.college} · {education.university}
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="mt-10">
              <h3 className="eyebrow">Technical interests</h3>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                variants={{ show: { transition: { staggerChildren: 0.06 } } }}
                className="mt-5 flex flex-wrap gap-2.5"
              >
                {profile.interests.map((interest) => (
                  <motion.li
                    key={interest}
                    variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/85 transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    {interest}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div ref={figureRef} className="relative lg:sticky lg:top-28">
              <div ref={frameRef} className="relative aspect-[7/6] overflow-hidden rounded-[2rem] border border-white/10 bg-ink">
                <img
                  data-parallax-image
                  src={workspace}
                  alt="Illustration of a developer workspace with a laptop showing code, a phone showing an app interface and floating panels"
                  width={1040}
                  height={891}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.14] object-cover"
                />
              </div>
              <span aria-hidden className="glass animate-float absolute -left-2 top-6 flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold sm:-left-5">
                <SiReact className="size-4 text-[#61DAFB]" /> React Native
              </span>
              <span aria-hidden className="glass animate-float absolute -right-2 top-1/3 flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold [animation-delay:-3s] sm:-right-4">
                <SiTypescript className="size-4 text-[#4A93E0]" /> TypeScript
              </span>

              <dl className="mt-4 grid grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass flex flex-col-reverse gap-1 rounded-2xl p-5">
                    <dt className="text-xs leading-snug text-muted">{stat.label}</dt>
                    <dd className="text-gradient font-display text-4xl font-bold tabular-nums">
                      <CountUp value={stat.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
