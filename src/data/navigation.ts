import type { NavItem, SectionId } from "@/types";

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

/** Every section in document order */
export const sectionIds: readonly SectionId[] = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "contact",
];
