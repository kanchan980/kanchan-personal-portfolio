import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { Magnetic } from "@/components/ui/Magnetic";
import { siteConfig } from "@/config/site";
import { useToast } from "@/providers/Toast";
import { cn } from "@/utils/cn";

const networks = [
  { id: "github", label: "GitHub", icon: SiGithub },
  { id: "linkedin", label: "LinkedIn", icon: FaLinkedinIn },
] as const;

interface SocialLinksProps {
  className?: string;
  showLabels?: boolean;
}

/** Links come from src/config/site.ts. Unset ones say so instead of going nowhere. */
export function SocialLinks({ className, showLabels = false }: SocialLinksProps) {
  const toast = useToast();

  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {networks.map(({ id, label, icon: Icon }) => {
        const href = siteConfig.social[id];
        const classes = cn(
          "glass inline-flex h-11 items-center justify-center gap-2.5 rounded-full text-sm font-semibold transition-colors hover:border-accent/60 hover:text-accent",
          showLabels ? "px-5" : "w-11",
        );
        const content = (
          <>
            <Icon aria-hidden className="size-4" />
            {showLabels ? <span>{label}</span> : null}
          </>
        );

        return (
          <li key={id}>
            <Magnetic strength={0.4}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className={classes}>
                  {content}
                </a>
              ) : (
                <button
                  type="button"
                  aria-label={`${label}, link coming soon`}
                  title={`${label} link coming soon`}
                  onClick={() => toast(`The ${label} profile link hasn’t been added yet.`)}
                  className={cn(classes, "border-dashed text-white/60")}
                >
                  {content}
                </button>
              )}
            </Magnetic>
          </li>
        );
      })}
    </ul>
  );
}
