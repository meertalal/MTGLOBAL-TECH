import { useEffect, useState, type RefObject } from "react";

const revealBaseClass =
  "transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

/**
 * Reveal once — animates the first time the element scrolls into view,
 * then stays visible (no replay on subsequent scrolls).
 */
export function useReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  delay = 0,
  direction: "up" | "down" = "up",
) {
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  const hiddenTransform =
    direction === "down" ? "-translate-y-6" : "translate-y-6";

  return {
    style: { transitionDelay: `${delay}ms` },
    className: `${revealBaseClass} ${
      visible ? "" : "will-change-transform"
    } ${
      visible ? "opacity-100" : `${hiddenTransform} opacity-0`
    }`,
  };
}
