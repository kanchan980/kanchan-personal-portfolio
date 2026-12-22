import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

interface CursorState {
  mode: "hidden" | "idle" | "hover" | "label";
  label?: string;
}

/** Follower ring layered over the native cursor (mouse only). */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  return fine && !reduced ? <Cursor /> : null;
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });
  const [state, setState] = useState<CursorState>({ mode: "hidden" });

  useEffect(() => {
    const apply = (next: CursorState) =>
      setState((previous) => (previous.mode === next.mode && previous.label === next.label ? previous : next));

    const resolve = (target: Element | null): CursorState => {
      const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
      if (labelled) return { mode: "label", label: labelled.dataset.cursorLabel };
      if (target?.closest("input, textarea")) return { mode: "hidden" };
      if (target?.closest("a, button, label")) return { mode: "hover" };
      return { mode: "idle" };
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      apply(resolve(event.target as Element));
    };
    const hide = () => apply({ mode: "hidden" });
    // Content can change under a still pointer (click, scroll): drop stale labels.
    const settle = () => setState((previous) => (previous.mode === "label" || previous.mode === "hover" ? { mode: "idle" } : previous));

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", settle, { passive: true });
    window.addEventListener("scroll", settle, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", settle);
      window.removeEventListener("scroll", settle);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [x, y]);

  const size = state.mode === "label" ? 84 : state.mode === "hover" ? 52 : 30;
  const hidden = state.mode === "hidden";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[110]">
      <motion.div
        className="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-bold uppercase tracking-widest"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: size,
          height: size,
          opacity: hidden ? 0 : 1,
          backgroundColor: state.mode === "label" ? "rgba(101,92,255,0.95)" : "rgba(101,92,255,0)",
          borderColor: state.mode === "hover" ? "rgba(0,212,255,0.9)" : "rgba(255,255,255,0.35)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
      >
        {state.mode === "label" ? state.label : null}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ x, y }}
        animate={{ opacity: hidden || state.mode === "label" ? 0 : 1 }}
      />
    </div>
  );
}
