import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
import { usePortfolioSlider } from "./usePortfolioSlider";
import { portfolioProjects, type PortfolioProject } from "../data/portfolio";
import PortfolioRail from "./PortfolioRail";
import { ProjectArtwork } from "./PortfolioCard";
import ProjectViewer from "./ProjectViewer";
import "../design/portfolio.css";

const featured = portfolioProjects
  .filter((project) => project.feature)
  .sort((a, b) => Number(!!b.website) - Number(!!a.website));

export default function PortfolioSection({ fullPage = false }: { fullPage?: boolean }) {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [paused, setPaused] = useState(false);
  const { viewport, carousel, active, visible, hoverHandlers, reducedMotion } =
    usePortfolioSlider(8500, paused || !!selected, setPaused);

  function goTo(index: number) {
    setPaused(true);
    carousel?.scrollTo((index + featured.length) % featured.length);
  }

  return (
    <section id="work" className="work-section" aria-label="Our work">
      {fullPage && <h1 className="sr-only">Our work</h1>}
      <div className="p-container">
        <div
          className="work-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
          onFocus={(event) => {
            if (event.target.matches(":focus-visible")) setPaused(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") goTo(active - 1);
            if (event.key === "ArrowRight") goTo(active + 1);
          }}
        >
          <div ref={viewport} {...hoverHandlers}>
            <div className="work-track" aria-live={paused ? "polite" : "off"}>
              {featured.map((project, index) => {
                const reel = project.media?.type === "reel";
                return (
                  <div
                    className="work-slide"
                    data-project={project.id}
                    key={project.id}
                    aria-hidden={active !== index}
                  >
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-label={`Open ${project.name}`}
                      className={`work-feature-art ${reel ? "work-feature-reel" : "work-feature-site"}`}
                      onClick={() => setSelected(project)}
                    >
                      {project.feature?.frames?.map((src) => (
                        <img className="work-side-frame" key={src} src={src} alt="" loading="lazy" draggable={false} />
                      ))}
                      <span className="work-feature-main">
                        <ProjectArtwork
                          project={project}
                          playing={active === index && visible && !reducedMotion && !selected}
                        />
                      </span>
                    </button>
                    <div className="work-copy">
                      <span className="work-label"><Sparkles size={16} /> Featured work</span>
                      <h2>{project.name}</h2>
                      <p>{project.feature?.description}</p>
                      <button
                        type="button"
                        className="work-action"
                        tabIndex={index === active ? 0 : -1}
                        onClick={() => setSelected(project)}
                      >
                        {reel ? <><Play size={16} fill="currentColor" /> Watch reel</> :
                          <>View project <ArrowUpRight size={18} /></>}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="work-pagination">
            {featured.map((project, index) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Show ${project.name}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => goTo(index)}
              />
            ))}
            {!reducedMotion && (
              <button
                className="work-pause"
                type="button"
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
              </button>
            )}
          </div>
          <div className="work-controls">
            <button type="button" aria-label="Previous featured project" onClick={() => goTo(active - 1)}>
              <ChevronLeft />
            </button>
            <button type="button" aria-label="Next featured project" onClick={() => goTo(active + 1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
        <PortfolioRail fullPage={fullPage} onOpen={setSelected} paused={paused} onPause={setPaused} viewing={!!selected} />
      </div>
      {selected && <ProjectViewer project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
