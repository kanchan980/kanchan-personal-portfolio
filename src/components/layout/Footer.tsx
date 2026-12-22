import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";

export function Footer() {
  const { goTo, linkTo } = useSectionNavigation();
  const { scrollYProgress } = useScroll();
  const ring = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-ink">
      <div aria-hidden className="absolute -bottom-48 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
      <div className="shell relative pb-8 pt-16">
        <div className="flex flex-col gap-9 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-2xl font-bold">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.jobTitle}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={linkTo(item.id)} className="text-sm font-semibold text-muted transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks />
        </div>

        <p
          aria-hidden
          className="text-outline mt-14 select-none whitespace-nowrap text-center font-display text-[18vw] font-bold uppercase leading-[0.85] tracking-[-0.05em] xl:text-[16rem]"
        >
          Kanchan
        </p>

        <div className="mt-10 flex items-center justify-between gap-6 border-t border-white/[0.08] pt-6">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <Magnetic strength={0.45}>
            <button
              type="button"
              onClick={() => goTo("home")}
              aria-label="Back to top"
              className="group relative inline-flex size-14 items-center justify-center overflow-hidden rounded-full"
            >
              <svg aria-hidden viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
                <circle cx="28" cy="28" r="26" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                <motion.circle cx="28" cy="28" r="26" fill="none" stroke="#00D4FF" strokeWidth="2" style={{ pathLength: ring }} />
              </svg>
              <ArrowUp aria-hidden className="size-5 transition-transform duration-300 group-hover:-translate-y-10" />
              <ArrowUp aria-hidden className="absolute size-5 translate-y-10 text-accent transition-transform duration-300 group-hover:translate-y-0" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
