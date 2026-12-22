import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export type SectionId = "home" | "about" | "skills" | "experience" | "projects" | "education" | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  note: string;
  skills: Skill[];
}

export interface Milestone {
  id: string;
  marker: string;
  title: string;
  points: string[];
  icon: LucideIcon;
}

export interface ProjectLink {
  kind: "play" | "github" | "live";
  label: string;
  href: string;
  /** Repository or listing that is not publicly visible */
  isPrivate?: boolean;
}

export type ArtworkVariant = "radar" | "packaging" | "workflow" | "calendar" | "multilingual" | "villa" | "modules";

export interface Project {
  /** Also the file name used to look up a screenshot in src/assets/projects */
  slug: string;
  title: string;
  shortName: string;
  category: string;
  platform: "Mobile app" | "Website" | "Web app";
  summary: string;
  scopeLabel: string;
  scope: string[];
  stack: string[];
  links: ProjectLink[];
  artwork: ArtworkVariant;
  accent: [string, string];
  screenshotCaption?: string;
  siteDomain?: string;
}

export interface SiteConfig {
  social: { github: string; linkedin: string };
  contact: { email: string; formEndpoint: string; web3formsKey: string };
  resume: { url: string; fileName: string };
}
