import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { portfolioProjects } from "../data/portfolio";
import PortfolioCard from "./PortfolioCard";
import "../design/portfolio.css";

export default function PortfolioSection() {
  const [autoScroll] = useState(() => AutoScroll({
    speed: 0.55,
    startDelay: 1400,
    playOnInit: false,
    stopOnFocusIn: false,
  }));
  const [viewportRef, carousel] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
    duration: 30,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  }, [autoScroll]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!carousel) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let dragging = false;

    const syncRotation = () => {
      if (visible && !paused && !hovered && !focused && !dragging && !reducedMotion.matches && !document.hidden) {
        autoScroll.play();
      } else {
        autoScroll.stop();
      }
    };
    const startDrag = () => {
      dragging = true;
      syncRotation();
    };
    const endDrag = () => {
      dragging = false;
      syncRotation();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncRotation();
    });
    observer.observe(carousel.rootNode());
    carousel.on("pointerDown", startDrag).on("pointerUp", endDrag).on("reInit", syncRotation);
    reducedMotion.addEventListener("change", syncRotation);
    document.addEventListener("visibilitychange", syncRotation);

    return () => {
      observer.disconnect();
      carousel.off("pointerDown", startDrag).off("pointerUp", endDrag).off("reInit", syncRotation);
      reducedMotion.removeEventListener("change", syncRotation);
      document.removeEventListener("visibilitychange", syncRotation);
      autoScroll.stop();
    };
  }, [carousel, autoScroll, paused, hovered, focused]);

  const step = (direction: "previous" | "next") => {
    if (!carousel) return;
    const resume = autoScroll.isPlaying();
    autoScroll.stop();
    if (direction === "previous") carousel.scrollPrev();
    else carousel.scrollNext();
    if (resume) autoScroll.play();
  };

  return (
    <section id="work" className="work-section" aria-labelledby="work-heading">
      <div className="p-container">
        <div className="work-section-header">
          <div>
            <p className="work-kicker">Portfolio</p>
            <h2 id="work-heading">Selected work</h2>
            <p className="work-intro">See who we worked with and what we delivered, from brand launches to family celebrations.</p>
          </div>
          <Link to="/work" className="work-primary-link">
            View all work <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
        <div
          className="work-carousel"
          role="group"
          aria-label="Selected projects"
          aria-roledescription="carousel"
          onFocus={(event) => setFocused(!event.target.closest(".work-carousel-rotation"))}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        >
          <div className="work-carousel-controls">
            <button
              type="button"
              className="work-carousel-rotation"
              onClick={() => setPaused((value) => !value)}
              aria-controls="work-carousel-track"
            >
              {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              {paused ? "Resume scrolling" : "Pause scrolling"}
            </button>
            <button type="button" onClick={() => step("previous")} aria-label="Previous project" aria-controls="work-carousel-track">
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step("next")} aria-label="Next project" aria-controls="work-carousel-track">
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
          <div
            className="work-carousel-viewport"
            ref={viewportRef}
            onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
            onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
          >
            <div id="work-carousel-track" className="work-carousel-track">
              {portfolioProjects.map((project) => (
                <div className="work-slide" key={project.id}>
                  <PortfolioCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
