import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { projectScreenshots } from "@/lib/assets";
import type { Project } from "@/types";
import { cn } from "@/utils/cn";

function Screenshot({ project, src }: { project: Project; src: string }) {
  const website = project.platform !== "Mobile app";
  return (
    <div className="relative flex h-full w-full items-center justify-center px-[9%] py-[6%]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(101,92,255,0.6),transparent_55%),radial-gradient(circle_at_85%_95%,rgba(0,212,255,0.45),transparent_55%)]"
      />
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-white/15 shadow-[0_30px_80px_-18px_rgba(0,0,0,0.85)]",
          website ? "w-full" : "flex h-full justify-center",
        )}
      >
        {website ? (
          <div aria-hidden className="flex items-center gap-1.5 bg-[#171c30] px-3 py-2">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
            {project.siteDomain ? <span className="ml-2 truncate font-mono text-[10px] text-muted">{project.siteDomain}</span> : null}
          </div>
        ) : null}
        <img
          src={src}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          decoding="async"
          className={website ? "block h-auto w-full" : "h-full w-auto object-contain"}
        />
      </div>
    </div>
  );
}

interface ProjectVisualProps {
  project: Project;
  className?: string;
  /** Extra width on both sides so the desktop gallery can parallax it */
  bleed?: boolean;
}

/** Screenshot when one exists in src/assets/projects, abstract artwork otherwise. */
export function ProjectVisual({ project, className, bleed = false }: ProjectVisualProps) {
  const screenshot = projectScreenshots[project.slug];

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-ink-2", className)}>
      <div data-parallax className={cn("absolute inset-y-0", bleed ? "-inset-x-[7%]" : "inset-x-0")}>
        <div className="h-full w-full transition-[scale] duration-700 ease-out group-hover:scale-[1.06]">
          {screenshot ? <Screenshot project={project} src={screenshot} /> : <ProjectArtwork project={project} />}
        </div>
      </div>
      <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-ink/75 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
        {screenshot ? (project.screenshotCaption ?? "Screenshot") : "Concept artwork"}
      </span>
    </div>
  );
}
