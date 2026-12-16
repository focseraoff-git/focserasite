import { useEffect, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";

export function usePortfolioSlider(delay: number, paused: boolean, onPause: (paused: boolean) => void) {
  const reducedMotion = useReducedMotion();
  const [viewport, carousel] = useEmblaCarousel({
    align: "start",
    loop: true,
    duration: 32,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  // React keeps the expanded preview portal inside the same hover boundary.
  const hoverHandlers = {
    onPointerEnter: (event: PointerEvent) => { if (event.pointerType === "mouse") setHovered(true); },
    onPointerLeave: () => setHovered(false),
  };

  useEffect(() => {
    if (!carousel) return;
    const update = () => setActive(carousel.selectedScrollSnap());
    const stop = () => onPause(true);
    const node = carousel.rootNode();
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.35;
      sync();
    }, { threshold: 0.35 });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    carousel.on("select", update).on("reInit", update).on("pointerDown", stop).on("slideFocus", stop);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      carousel.off("select", update).off("reInit", update).off("pointerDown", stop).off("slideFocus", stop);
    };
  }, [carousel, onPause]);

  useEffect(() => {
    if (!carousel || !visible || paused || hovered || reducedMotion) return;
    const timer = window.setInterval(() => {
      // Small filtered collections may have too few cards for Embla to loop.
      if (carousel.canScrollNext()) carousel.scrollNext();
      else if (carousel.canScrollPrev()) carousel.scrollTo(0);
    }, delay);
    return () => window.clearInterval(timer);
  }, [carousel, delay, visible, paused, hovered, reducedMotion]);

  return { viewport, carousel, active, visible, hovered, hoverHandlers, reducedMotion };
}
