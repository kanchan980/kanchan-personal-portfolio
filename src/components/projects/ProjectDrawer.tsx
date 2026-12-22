import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { useSmoothScroll } from "@/providers/SmoothScroll";
import type { Project } from "@/types";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
  onAsk: (project: Project) => void;
}

export function ProjectDrawer({ project, onClose, onAsk }: ProjectDrawerProps) {
  // Portalled so the pinned (transformed) gallery can't trap the fixed layer.
  return createPortal(
    <AnimatePresence>
      {project ? <DrawerPanel key={project.slug} project={project} onClose={onClose} onAsk={onAsk} /> : null}
    </AnimatePresence>,
    document.body,
  );
}

function DrawerPanel({ project, onClose, onAsk }: ProjectDrawerProps & { project: Project }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const afterExit = useRef<(() => void) | null>(null);
  const titleId = useId();
  const { lock, unlock } = useSmoothScroll();

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    lock();
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      unlock();
      if (afterExit.current) afterExit.current();
      else previous?.focus({ preventScroll: true });
    };
  }, [lock, unlock, onClose]);

  const ask = () => {
    afterExit.current = () => onAsk(project);
    onClose();
  };

  return (
    <motion.div className="fixed inset-0 z-[90]" initial="closed" animate="open" exit="closed">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-ink/75 backdrop-blur-sm"
        variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
        onClick={onClose}
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        className="absolute inset-y-0 right-0 w-full max-w-xl overflow-y-auto overscroll-contain border-l border-white/10 bg-ink-2 shadow-2xl"
        variants={{ closed: { x: "100%" }, open: { x: 0 } }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-ink-2/90 px-6 py-3.5 backdrop-blur">
          <span className="eyebrow">{project.platform}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="glass flex size-10 items-center justify-center rounded-full transition-colors hover:border-accent/60"
          >
            <X aria-hidden className="size-4" />
          </button>
        </div>

        <div className="group aspect-[16/11]">
          <ProjectVisual project={project} />
        </div>

        <div className="space-y-8 px-6 py-8">
          <div>
            <p className="text-sm text-muted">{project.category}</p>
            <h3 id={titleId} className="mt-2 font-display text-3xl font-bold uppercase leading-tight tracking-tight">
              {project.title}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
          </div>

          <div>
            <h4 className="eyebrow">{project.scopeLabel}</h4>
            <motion.ul
              className="mt-4 grid grid-cols-2 gap-2"
              variants={{ open: { transition: { staggerChildren: 0.05, delayChildren: 0.3 } } }}
            >
              {project.scope.map((item) => (
                <motion.li
                  key={item}
                  variants={{ closed: { opacity: 0, y: 14 }, open: { opacity: 1, y: 0 } }}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm"
                >
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div>
            <h4 className="eyebrow">Built with</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <ProjectLinks project={project} onAsk={ask} />
            {project.links.some((link) => link.isPrivate) ? (
              <p className="text-xs text-muted">Private repositories open only for collaborators.</p>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
