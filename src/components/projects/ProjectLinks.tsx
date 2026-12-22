import { ArrowUpRight, ExternalLink, Lock, Plus } from "lucide-react";
import { SiGithub, SiGoogleplay } from "react-icons/si";
import type { Project } from "@/types";
import { cn } from "@/utils/cn";

const icons = { play: SiGoogleplay, github: SiGithub, live: ExternalLink };

const pill =
  "group/link inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-300";

interface ProjectLinksProps {
  project: Project;
  onAsk: () => void;
  onDetails?: () => void;
}

export function ProjectLinks({ project, onAsk, onDetails }: ProjectLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.links.map((link) => {
        const Icon = icons[link.kind];
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            title={link.isPrivate ? "Private repository: visible to collaborators only" : undefined}
            className={cn(pill, link.kind === "github" ? "glass hover:border-accent/60" : "bg-white text-ink hover:bg-accent")}
          >
            <Icon aria-hidden className="size-4" />
            {link.label}
            {link.isPrivate ? (
              <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-wider text-muted">
                <Lock aria-hidden className="size-2.5" />
                Private
              </span>
            ) : null}
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover/link:rotate-45" />
            <span className="sr-only">
              , {project.title} (opens in a new tab)
            </span>
          </a>
        );
      })}

      {project.links.length === 0 ? (
        <button type="button" onClick={onAsk} className={cn(pill, "glass hover:border-accent/60")}>
          Ask about this project
          <span className="sr-only">: {project.title}</span>
          <ArrowUpRight aria-hidden className="size-4 text-accent transition-transform group-hover/link:rotate-45" />
        </button>
      ) : null}

      {onDetails ? (
        <button type="button" onClick={onDetails} className={cn(pill, "px-2 text-white/75 hover:text-accent")}>
          Details
          <span className="sr-only"> of {project.title}</span>
          <Plus aria-hidden className="size-4 transition-transform duration-300 group-hover/link:rotate-90" />
        </button>
      ) : null}
    </div>
  );
}
