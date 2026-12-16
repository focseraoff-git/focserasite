import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { PortfolioProject } from "../data/portfolio";
import { ProjectArtwork } from "./PortfolioCard";

export default function ProjectViewer({ project, onClose }: {
  project: PortfolioProject;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [live, setLive] = useState(true);
  const { media, website, name } = project;
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  return (
    <dialog
      className="work-viewer"
      data-format={media?.type}
      ref={dialog}
      aria-labelledby="work-project-title"
      onCancel={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="work-detail">
        <button type="button" className="work-close" aria-label="Close project" onClick={onClose}>
          <X size={19} />
        </button>
        <div className="work-preview">
          {media?.type === "reel" ? (
            <video src={media.src} poster={media.poster} controls autoPlay playsInline aria-label={`${name} reel`} />
          ) : website ? (
            <div className="work-site-view">
              <ProjectArtwork project={project} playing={live} interactive />
            </div>
          ) : <ProjectArtwork project={project} />}
        </div>
        <div className="work-info">
          <span className="work-label">{project.industry}</span>
          <h2 id="work-project-title">{name}</h2>
          <ul aria-label="Services provided">
            {project.services.map((service) => <li key={service}>{service}</li>)}
          </ul>
          {website && (
            <>
              <a href={website} className="work-action" target="_blank" rel="noopener noreferrer">
                Visit website <ArrowUpRight size={17} />
              </a>
              <button type="button" className="work-site-toggle" onClick={() => setLive(!live)}>
                {live ? "Show screenshot" : "Show live website"}
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
