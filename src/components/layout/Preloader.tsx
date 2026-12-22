import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap";
import { useSmoothScroll } from "@/providers/SmoothScroll";

const WORDS = ["React", "React Native", "TypeScript"];
const curtain = [0.76, 0, 0.24, 1] as const;
const covered = { clipPath: "inset(0% 0% 0% 0%)" };
const lifted = { clipPath: "inset(0% 0% 100% 0%)" };

/** Percentage counter that waits for fonts, then lifts like a curtain. */
export function Preloader({ onReveal }: { onReveal: () => void }) {
  const reduced = usePrefersReducedMotion();
  const { lock, unlock } = useSmoothScroll();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) {
      onReveal();
      return;
    }

    let cancelled = false;
    let released = false;
    let timeout = 0;
    let outro: gsap.core.Tween | undefined;
    lock();
    const release = () => {
      if (released) return;
      released = true;
      unlock();
    };

    const counter = { value: 0 };
    const update = () => setProgress(Math.round(counter.value));
    const intro = gsap.to(counter, { value: 88, duration: 1.35, ease: "power2.inOut", onUpdate: update });
    const introDone = new Promise<void>((resolve) => intro.eventCallback("onComplete", () => resolve()));
    const fontsReady = Promise.race([
      document.fonts.ready,
      new Promise((resolve) => {
        timeout = window.setTimeout(resolve, 2500);
      }),
    ]);

    Promise.all([introDone, fontsReady]).then(() => {
      if (cancelled) return;
      outro = gsap.to(counter, {
        value: 100,
        duration: 0.4,
        ease: "power1.out",
        onUpdate: update,
        onComplete: () => {
          release();
          setDone(true);
          onReveal();
        },
      });
    });

    return () => {
      cancelled = true;
      intro.kill();
      outro?.kill();
      window.clearTimeout(timeout);
      release();
    };
  }, [reduced, lock, unlock, onReveal]);

  const visible = !done && !reduced;
  const word = WORDS[Math.min(WORDS.length - 1, Math.floor(progress / (100 / WORDS.length)))];

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="accent-layer"
          aria-hidden
          className="fixed inset-0 z-[99] bg-linear-to-br from-primary to-accent"
          initial={{ ...covered, opacity: 0 }}
          exit={{ ...lifted, opacity: 1 }}
          transition={{ duration: 0.85, ease: curtain, delay: 0.14, opacity: { duration: 0, delay: 0 } }}
        />
      ) : null}
      {visible ? (
        <motion.div
          key="panel"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-5 py-6 sm:px-10 sm:py-8"
          initial={covered}
          exit={lifted}
          transition={{ duration: 0.85, ease: curtain }}
        >
          <span role="status" className="sr-only">
            Loading Kanchan Bembalge’s portfolio
          </span>
          <div aria-hidden className="grid-bg absolute inset-0" />
          <div aria-hidden className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[130px]" />

          <div aria-hidden className="relative flex items-center justify-between">
            <span className="font-display text-xl font-bold">
              KB<span className="text-accent">.</span>
            </span>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted">Portfolio © {new Date().getFullYear()}</span>
          </div>

          <div aria-hidden className="relative text-center">
            <p className="font-display text-[clamp(6rem,24vw,17rem)] font-bold leading-none tracking-[-0.06em] tabular-nums">
              {progress}
              <span className="align-top text-[0.25em] text-accent">%</span>
            </p>
            <p className="mt-3 font-serif text-3xl italic text-muted">{word}</p>
          </div>

          <div aria-hidden className="relative">
            <div className="mb-3 flex justify-between font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted">
              <span>Kanchan Bembalge</span>
              <span>Loading</span>
            </div>
            <div className="h-px w-full bg-white/10">
              <div className="h-full origin-left bg-linear-to-r from-primary to-accent" style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
