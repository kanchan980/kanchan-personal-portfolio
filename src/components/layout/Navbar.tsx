import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navItems } from "@/data/navigation";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { useSmoothScroll } from "@/providers/SmoothScroll";
import type { SectionId } from "@/types";
import { cn } from "@/utils/cn";

const circleClosed = "circle(0% at 90% 4%)";
const circleOpen = "circle(165% at 90% 4%)";

export function Navbar({ active, ready }: { active: SectionId; ready: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pending = useRef<SectionId | null>(null);
  const { lock, unlock } = useSmoothScroll();
  const { goTo, linkTo } = useSectionNavigation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    lock();
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current || !toggleRef.current) return;
      const items = [toggleRef.current, ...menuRef.current.querySelectorAll<HTMLElement>("a[href], button")];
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
    const focusTimer = window.setTimeout(() => menuRef.current?.querySelector("a")?.focus(), 450);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      unlock();
    };
  }, [open, lock, unlock]);

  // Scroll only after the menu has released its scroll lock.
  useEffect(() => {
    if (open || !pending.current) return;
    const id = pending.current;
    pending.current = null;
    goTo(id);
  }, [open, goTo]);

  const selectFromMenu = (id: SectionId) => (event: MouseEvent) => {
    event.preventDefault();
    pending.current = id;
    setOpen(false);
  };

  return (
    <>
      <motion.header
        layoutRoot
        initial={{ y: -20, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500",
          scrolled && !open ? "border-white/[0.07] bg-ink/70 backdrop-blur-xl" : "border-transparent",
        )}
      >
        <nav aria-label="Primary" className="shell flex h-16 items-center justify-between lg:h-20">
          <a href="#home" onClick={linkTo("home")} aria-label="KB. — Kanchan Bembalge, back to top" className="font-display text-2xl font-bold tracking-tight">
            KB<span className="text-accent">.</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={linkTo(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block px-4 py-2 text-sm font-semibold transition-colors",
                      "after:absolute after:inset-x-4 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-white/40 after:transition-transform hover:after:scale-x-100",
                      isActive ? "text-white" : "text-muted hover:text-white",
                    )}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-4 -bottom-0.5 z-10 h-0.5 rounded-full bg-linear-to-r from-primary to-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <Magnetic>
              <a
                href="#contact"
                onClick={linkTo("contact")}
                className="glass group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors hover:border-accent/60"
              >
                Let’s talk
                <ArrowUpRight aria-hidden className="size-4 text-accent transition-transform group-hover:rotate-45" />
              </a>
            </Magnetic>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="glass inline-flex size-11 items-center justify-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="menu"
            ref={menuRef}
            id="mobile-menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-5 pb-8 pt-20 sm:px-8 lg:hidden"
            initial={{ clipPath: circleClosed }}
            animate={{ clipPath: circleOpen }}
            exit={{ clipPath: circleClosed }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
            <div aria-hidden className="pointer-events-none absolute -right-24 bottom-10 size-80 rounded-full bg-primary/30 blur-[110px]" />
            <nav aria-label="Mobile" className="relative">
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
              >
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    variants={{ hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0 } }}
                    className="border-b border-white/10"
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={selectFromMenu(item.id)}
                      aria-current={active === item.id ? "location" : undefined}
                      className="flex items-baseline gap-4 py-3.5 font-display text-[clamp(1.9rem,9vw,3rem)] font-bold uppercase tracking-tight aria-[current=location]:text-accent"
                    >
                      <span className="font-mono text-xs font-normal text-accent">0{index + 1}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>
            <div className="relative mt-auto pt-8">
              <SocialLinks showLabels />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
