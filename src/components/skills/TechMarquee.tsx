import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { useRef } from "react";
import { allSkills } from "@/data/skills";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import type { Skill } from "@/types";
import { cn } from "@/utils/cn";

interface RowProps {
  items: Skill[];
  /** Percent of the track per second; the sign sets the direction */
  velocity: number;
  outline?: boolean;
}

/** Endless row that speeds up and reverses with the scroll, and slows on hover. */
function Row({ items, velocity, outline = false }: RowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef);
  const reduced = usePrefersReducedMotion();
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-1600, 0, 1600], [-4, 0, 4]);
  const x = useTransform(offset, (value) => `${wrap(-50, -25, value)}%`);
  const direction = useRef(1);
  const hovered = useRef(false);

  useAnimationFrame((_, delta) => {
    if (!inView || reduced) return;
    const current = boost.get();
    if (current > 0.05) direction.current = 1;
    else if (current < -0.05) direction.current = -1;
    const speed = (1 + Math.abs(current)) * (hovered.current ? 0.15 : 1);
    offset.set(offset.get() + velocity * direction.current * speed * (Math.min(delta, 64) / 1000));
  });

  return (
    <div
      ref={rowRef}
      className="flex overflow-hidden whitespace-nowrap"
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
    >
      <motion.div className="flex shrink-0" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {items.map(({ name, icon: Icon, color }) => (
              <li key={name} className="group flex items-center gap-4 px-6 md:gap-6 md:px-9">
                <Icon className="size-7 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125 md:size-10" style={{ color }} />
                <span
                  className={cn(
                    "font-display text-[clamp(2.4rem,6vw,5rem)] font-bold uppercase leading-tight tracking-[-0.03em] transition-colors",
                    outline ? "text-outline group-hover:text-white" : "text-white/90 group-hover:text-accent",
                  )}
                >
                  {name}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

/** Decorative: every technology here is already listed in the groups above. */
export function TechMarquee() {
  const half = Math.ceil(allSkills.length / 2);
  return (
    <div aria-hidden className="relative mt-14 space-y-1 border-y border-white/[0.07] bg-ink/40 py-6 md:py-9">
      <Row items={allSkills.slice(0, half)} velocity={-0.9} />
      <Row items={allSkills.slice(half)} velocity={0.9} outline />
    </div>
  );
}
