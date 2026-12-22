import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { projects } from "@/data/projects";
import type { Project } from "@/types";

const spring = { stiffness: 260, damping: 26, mass: 0.6 };

/** Jump list with a preview that trails the cursor. */
export function ProjectIndex({ onSelect }: { onSelect: (index: number) => void }) {
  const [preview, setPreview] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const follow = (event: PointerEvent) => {
    x.set(event.clientX);
    y.set(event.clientY);
  };

  const show = (project: Project) => (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (!preview) {
      springX.jump(event.clientX);
      springY.jump(event.clientY);
    }
    follow(event);
    setPreview(project);
  };

  return (
    <>
      <ul className="mt-5 border-t border-white/10" onPointerMove={follow} onPointerLeave={() => setPreview(null)}>
        {projects.map((project, index) => (
          <li key={project.slug} className="border-b border-white/10">
            <button
              type="button"
              onPointerEnter={show(project)}
              onClick={() => {
                setPreview(null);
                onSelect(index);
              }}
              className="group flex w-full items-center gap-4 py-[clamp(0.25rem,0.8vh,0.6rem)] text-left text-sm font-semibold text-white/75 transition-colors hover:text-white"
            >
              <span className="font-mono text-[0.66rem] text-accent">0{index + 1}</span>
              <span className="truncate transition-transform duration-300 group-hover:translate-x-2">{project.title}</span>
              <ArrowRight
                aria-hidden
                className="ml-auto size-4 shrink-0 -translate-x-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
              />
            </button>
          </li>
        ))}
      </ul>

      {createPortal(
        <AnimatePresence>
          {preview ? (
            <motion.div
              aria-hidden
              className="pointer-events-none fixed left-0 top-0 z-[65] -mt-28 ml-9 h-52 w-60 overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/60"
              style={{ x: springX, y: springY }}
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectVisual project={preview} />
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
