import { FaCss3Alt } from "react-icons/fa6";
import {
  SiAndroid,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostman,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { TbApi, TbBrandReactNative } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    note: "Web and mobile interfaces",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "React Native", icon: TbBrandReactNative, color: "#00D4FF" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#4A93E0" },
      { name: "HTML5", icon: SiHtml5, color: "#F06529" },
      { name: "CSS3", icon: FaCss3Alt, color: "#3A9BEA" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    note: "Server logic and APIs",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#6CC24A" },
      { name: "Python", icon: SiPython, color: "#5A9FD4" },
      { name: "PHP", icon: SiPhp, color: "#9AA3D6" },
      { name: "REST APIs", icon: TbApi, color: "#8F89FF" },
    ],
  },
  {
    id: "database",
    title: "Database",
    note: "Relational data",
    skills: [{ name: "MySQL", icon: SiMysql, color: "#6BA6D6" }],
  },
  {
    id: "tools",
    title: "Tools",
    note: "Everyday workflow",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "VS Code", icon: VscVscode, color: "#22A7F2" },
      { name: "Android SDK", icon: SiAndroid, color: "#3DDC84" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ],
  },
];

export const allSkills = skillGroups.flatMap((group) => group.skills);
