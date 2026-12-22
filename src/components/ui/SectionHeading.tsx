import { useRef } from "react";
import { SplitChars } from "@/components/ui/SplitChars";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  id: string;
  index: string;
  eyebrow: string;
  lines: { text: string; accent?: boolean }[];
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({ id, index, eyebrow, lines, className, titleClassName }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } })
        .from("[data-eyebrow]", { opacity: 0, x: -28, duration: 0.6, ease: "power3.out" })
        .from("[data-char]", { yPercent: 120, rotate: 8, duration: 0.9, ease: "power4.out", stagger: 0.018 }, "-=0.4");
    },
    { scope: ref, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className={className}>
      <p data-eyebrow className="eyebrow mb-5 flex items-center gap-3">
        <span aria-hidden className="h-px w-10 bg-linear-to-r from-primary to-accent" />
        {index} — {eyebrow}
      </p>
      <h2
        id={id}
        // leading comes last: tailwind-merge drops it if a later font size follows
        className={cn(
          "font-display text-[clamp(2.3rem,6.4vw,5.75rem)] font-bold uppercase tracking-[-0.04em]",
          titleClassName,
          "leading-[0.98]",
        )}
      >
        <span className="sr-only">{lines.map((line) => line.text).join(" ")}</span>
        <span aria-hidden="true">
          {lines.map((line) => (
            <span key={line.text} className="block">
              <SplitChars text={line.text} gradient={line.accent} />
            </span>
          ))}
        </span>
      </h2>
    </div>
  );
}
