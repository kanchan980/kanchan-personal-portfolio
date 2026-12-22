import { useCallback, type MouseEvent } from "react";
import { useSmoothScroll } from "@/providers/SmoothScroll";
import type { SectionId } from "@/types";

/** Smooth-scrolls to a section, updates the URL hash and moves focus with it. */
export function useSectionNavigation() {
  const { scrollTo } = useSmoothScroll();

  const goTo = useCallback(
    (id: SectionId) => {
      const section = document.getElementById(id);
      if (!section) return;
      section.focus({ preventScroll: true });
      scrollTo(id === "home" ? 0 : section);
      const url = id === "home" ? window.location.pathname + window.location.search : `#${id}`;
      window.history.replaceState(null, "", url);
    },
    [scrollTo],
  );

  /** For real anchor links: keeps modified clicks (open in new tab) working. */
  const linkTo = useCallback(
    (id: SectionId) => (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      goTo(id);
    },
    [goTo],
  );

  return { goTo, linkTo };
}
