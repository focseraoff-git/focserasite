import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { usePortfolioSlider } from "./usePortfolioSlider";
import { portfolioProjects, type PortfolioProject, type WorkCategory } from "../data/portfolio";
import PortfolioCard from "./PortfolioCard";

const filters = [
  ["all", "All work"],
  ["brand", "Brand & web"],
  ["social", "Social media"],
  ["events", "Events"],
] as const;

export default function PortfolioRail({
  fullPage,
  onOpen,
  paused,
  onPause,
  viewing,
}: {
  fullPage: boolean;
  onOpen: (project: PortfolioProject) => void;
  paused: boolean;
  onPause: (paused: boolean) => void;
  viewing: boolean;
}) {
  const [category, setCategory] = useState<WorkCategory | "all">("all");
  const projects = portfolioProjects.filter((item) => category === "all" || item.categories.includes(category));
  const { viewport, carousel, active, visible, hovered, hoverHandlers, reducedMotion } =
    usePortfolioSlider(5500, paused || viewing, onPause);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!carousel) return;
    const sync = () => {
      setCanPrev(carousel.canScrollPrev());
      setCanNext(carousel.canScrollNext());
    };
    carousel.on("select", sync).on("reInit", sync);
    carousel.scrollTo(0, true);
    sync();
    return () => {
      carousel.off("select", sync).off("reInit", sync);
    };
  }, [carousel, category]);

  return (
    <section className="work-rail" id="work-catalog" aria-label="Project collection">
      <div className="work-toolbar">
        <h2>Explore our work</h2>
        {fullPage ? (
          <div className="work-filters" role="group" aria-label="Filter projects">
            {filters.map(([value, label]) => (
              <button type="button" key={value} aria-pressed={category === value} onClick={() => {
                onPause(true);
                setCategory(value);
              }}>
                {value === "all" ? <>All<span> work</span></> :
                  value === "social" ? <>Social<span> media</span></> : label}
              </button>
            ))}
          </div>
        ) : (
          <Link to="/work" className="work-all">View all <ArrowRight size={17} /></Link>
        )}
        {(canPrev || canNext) && (
          <div className="work-controls">
            {!reducedMotion && (
              <button type="button" aria-label={paused ? "Resume auto-scroll" : "Pause auto-scroll"} onClick={() => onPause(!paused)}>
                {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
              </button>
            )}
            <button type="button" disabled={!canPrev} onClick={() => { onPause(true); carousel?.scrollPrev(); }} aria-label="Previous projects">
              <ChevronLeft />
            </button>
            <button type="button" disabled={!canNext} onClick={() => { onPause(true); carousel?.scrollNext(); }} aria-label="Next projects">
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
      <div className="work-viewport" ref={viewport} {...hoverHandlers}>
        <div className="work-track">
          {projects.map((project, index) => (
            <div className="work-item" data-format={project.media?.type} key={project.id}>
              <PortfolioCard
                project={project}
                onOpen={onOpen}
                playing={index === active && visible && !hovered && !viewing && !reducedMotion}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
