import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const ScrollReveal = () => {
  const { pathname } = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>("#main-content");
    if (!main) return undefined;

    const sections = main.querySelectorAll<HTMLElement>("section");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => {
        section.dataset.scrollReveal = "visible";
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target instanceof HTMLElement) {
            entry.target.dataset.scrollReveal = "visible";
          }
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    const observeSections = () => {
      main
        .querySelectorAll<HTMLElement>("section:not([data-scroll-reveal])")
        .forEach((section) => {
          section.dataset.scrollReveal = "pending";
          observer.observe(section);
        });
    };

    observeSections();
    const mutations = new MutationObserver(observeSections);
    mutations.observe(main, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname, prefersReducedMotion]);

  return null;
};

export default ScrollReveal;
