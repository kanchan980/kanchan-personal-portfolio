import { Briefcase, Bug, Plug, Rocket, Smartphone, Users } from "lucide-react";
import type { Milestone } from "@/types";

export const experience = {
  company: "Sprintofy",
  role: "React Native Developer",
  startLabel: "June 2025",
  startYear: 2025,
  startMonth: 6,
} as const;

/** Calendar months since the joining date, so the figure never goes stale. */
export function monthsAtCompany(now = new Date()): number {
  const months = (now.getFullYear() - experience.startYear) * 12 + (now.getMonth() + 1 - experience.startMonth);
  return Math.max(1, months);
}

export const milestones: Milestone[] = [
  {
    id: "joined",
    marker: "June 2025",
    title: "Joined Sprintofy",
    points: ["Started as a React Native Developer."],
    icon: Briefcase,
  },
  {
    id: "build",
    marker: "Build",
    title: "Apps & components",
    points: ["Developing React Native applications.", "Creating reusable mobile UI components."],
    icon: Smartphone,
  },
  {
    id: "integrate",
    marker: "Integrate",
    title: "REST API integration",
    points: ["Integrating REST APIs into mobile applications."],
    icon: Plug,
  },
  {
    id: "quality",
    marker: "Debug & test",
    title: "Reliability",
    points: ["Application debugging.", "Testing application functionality."],
    icon: Bug,
  },
  {
    id: "release",
    marker: "Release",
    title: "Android delivery",
    points: ["Android application builds and releases."],
    icon: Rocket,
  },
  {
    id: "team",
    marker: "Present",
    title: "Building together",
    points: ["Collaborating on software development."],
    icon: Users,
  },
];
