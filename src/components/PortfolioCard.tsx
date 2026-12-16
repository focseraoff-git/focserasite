import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Flower2, Play, VolumeX } from "lucide-react";
import type { PortfolioProject } from "../data/portfolio";
import LiveWebsite from "./LiveWebsite";

export function ProjectArtwork({ project, playing = false, interactive = false }: {
  project: PortfolioProject;
  playing?: boolean;
  interactive?: boolean;
}) {
  const { media, name } = project;
  const [attempt, setAttempt] = useState(0);
  const source = media?.type === "reel" ? media.poster : attempt === 0 ? media?.src : media?.fallbackSrc;
  if (!source || attempt > 1) {
    return (
      <span className="work-invitation" aria-hidden="true">
        <Flower2 size={36} strokeWidth={1.25} />
        <em>{name}</em>
      </span>
    );
  }

  return (
    <>
      <img
        src={source}
        alt={media?.type === "reel" ? "" : media?.alt}
        loading="lazy"
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => setAttempt(attempt + 1)}
      />
      {playing && project.website && (
        <LiveWebsite url={project.website} name={name} interactive={interactive} />
      )}
      {playing && media?.type === "reel" && (
        <video
          className="work-hover-video"
          src={media.preview}
          poster={media.poster}
          muted autoPlay loop playsInline
          aria-hidden="true"
          onPlaying={(event) => event.currentTarget.classList.add("is-playing")}
        />
      )}
    </>
  );
}

// Expand around the original cover, keeping edge cards inside the visible viewport.
function previewBounds(cover: DOMRect) {
  const margin = 14;
  const top = 94;
  const scale = Math.min(1.52, (window.innerWidth - 2 * margin) / cover.width,
    (window.innerHeight - top - margin - 56) / cover.height);
  if (scale <= 1) return null;
  const width = cover.width * scale;
  const height = cover.height * scale;
  const x = Math.max(margin, Math.min(cover.left - (width - cover.width) / 2, window.innerWidth - width - margin));
  const y = Math.max(top, Math.min(cover.top - (height - cover.height) / 2, window.innerHeight - height - 56 - margin));
  return { x, y, width, start: { x: cover.left - x, y: cover.top - y, scale: 1 / scale } };
}

export default function PortfolioCard({ project, onOpen, playing }: {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject) => void;
  playing: boolean;
}) {
  const reel = project.media?.type === "reel";
  const cover = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [bounds, setBounds] = useState<ReturnType<typeof previewBounds>>(null);
  const reducedMotion = useReducedMotion();
  const close = () => {
    setHovered(false);
    setBounds(null);
  };
  const open = () => {
    close();
    onOpen(project);
  };

  useEffect(() => {
    if (!hovered) return;
    const timer = window.setTimeout(() => {
      if (cover.current) setBounds(previewBounds(cover.current.getBoundingClientRect()));
    }, 220);
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    window.addEventListener("blur", close);
    window.addEventListener("keydown", escape);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      window.removeEventListener("blur", close);
      window.removeEventListener("keydown", escape);
    };
  }, [hovered]);

  const coverClass = `work-cover work-cover--${project.media?.type ?? "art"}`;
  return (
    <div
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !event.buttons) setHovered(true);
      }}
      onPointerLeave={close}
      onPointerDown={close}
    >
      <button
        type="button"
        className="work-card"
        data-project={project.id}
        aria-label={`${reel ? "Watch reel" : "View project"} – ${project.name}`}
        onClick={open}
      >
        <span ref={cover} className={coverClass}>
          <ProjectArtwork project={project} playing={playing && !bounds} />
          <span className="work-open">
            {reel ? <Play size={14} fill="currentColor" /> : <ArrowUpRight size={18} />}
          </span>
        </span>
        <strong>{project.name}</strong>
        <span className="work-meta">{reel ? project.industry : project.services.slice(0, 2).join(" · ")}</span>
      </button>

      {/* A portal lets the preview extend beyond Embla's clipped track. */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {bounds && (
            <motion.button
              type="button"
              className="work-floating-preview"
              tabIndex={-1}
              aria-hidden="true"
              data-project={project.id}
              style={{ left: bounds.x, top: bounds.y, width: bounds.width, transformOrigin: "top left" }}
              initial={{ ...bounds.start, opacity: 0 }}
              animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              exit={{ ...bounds.start, opacity: 0, pointerEvents: "none", transition: { duration: reducedMotion ? 0 : .2 } }}
              transition={{ duration: reducedMotion ? 0 : .36, ease: [.2, .75, .2, 1] }}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={open}
            >
              <span className={coverClass}>
                <ProjectArtwork project={project} playing={!reducedMotion} />
              </span>
              <span className="work-preview-title">
                {reel && !reducedMotion && <VolumeX size={17} />}
                <strong>{project.name}</strong>
                {reel ? <Play size={15} fill="currentColor" /> : <ArrowUpRight size={18} />}
              </span>
            </motion.button>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
