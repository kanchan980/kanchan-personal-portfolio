import { motion } from "framer-motion";
import { TechMarquee } from "@/components/skills/TechMarquee";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tilt } from "@/components/ui/Tilt";
import { skillGroups } from "@/data/skills";
import type { Skill } from "@/types";

function SkillTile({ skill, index }: { skill: Skill; index: number }) {
  const Icon = skill.icon;
  return (
    <Magnetic strength={0.22} className="block w-full">
      <Tilt max={20} className="rounded-3xl">
        <div className="glow-border group flex h-28 w-full flex-col items-center justify-center gap-3 rounded-3xl border border-white/[0.07] bg-ink-2/80 px-2 transition-colors hover:bg-ink-2 sm:h-36 sm:w-36">
          <span
            aria-hidden
            className="absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: `radial-gradient(circle at 50% 40%, ${skill.color}30, transparent 68%)` }}
          />
          <span className="animate-float relative" style={{ animationDelay: `${index * -0.85}s` }}>
            <Icon aria-hidden className="size-8 transition-[scale] duration-300 group-hover:scale-115 sm:size-11" style={{ color: skill.color }} />
          </span>
          <span className="relative text-center text-xs font-semibold text-white/85 sm:text-sm">{skill.name}</span>
        </div>
      </Tilt>
    </Magnetic>
  );
}

export function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="relative py-24 md:py-36">
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent via-ink-2/55 to-transparent" />
      <div aria-hidden className="absolute -left-48 top-1/4 size-[30rem] rounded-full bg-primary/15 blur-[130px]" />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="skills-title"
            index="02"
            eyebrow="Technical skills"
            lines={[{ text: "Technologies" }, { text: "I work with.", accent: true }]}
          />
          <Reveal className="max-w-sm">
            <p className="leading-relaxed text-muted">The stack behind my web and mobile work, from interface to API to database.</p>
          </Reveal>
        </div>

        <div className="mt-14">
          {skillGroups.map((group, groupIndex) => (
            <div key={group.id} className="grid gap-6 border-t border-white/10 py-9 md:grid-cols-[12rem_1fr] lg:grid-cols-[18rem_1fr]">
              <Reveal>
                <p className="font-mono text-xs text-accent">0{groupIndex + 1}</p>
                <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight">{group.title}</h3>
                <p className="mt-1 text-sm text-muted">{group.note}</p>
              </Reveal>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                variants={{ show: { transition: { staggerChildren: 0.07 } } }}
                className="grid grid-cols-3 content-start gap-3 sm:flex sm:flex-wrap sm:gap-4"
              >
                {group.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skill.name}
                    variants={{ hidden: { opacity: 0, y: 36, scale: 0.88 }, show: { opacity: 1, y: 0, scale: 1 } }}
                    transition={{ type: "spring", stiffness: 160, damping: 18 }}
                  >
                    <SkillTile skill={skill} index={skillIndex + groupIndex} />
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <TechMarquee />
      </div>
    </section>
  );
}
