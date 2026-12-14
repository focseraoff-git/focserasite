import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Camera, Mail, Play, X } from "lucide-react";
import type { PortfolioProject } from "../data/portfolio";

function ProjectArtwork({ project }: { project: PortfolioProject }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const { media, name } = project;

  if (!media || imageFailed) {
    const Icon = media ? Camera : Mail;
    return (
      <div className="work-media work-media--placeholder" aria-hidden="true">
        <Icon size={36} strokeWidth={1.25} />
      </div>
    );
  }

  if (media.type === "reel") {
    return (
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button type="button" className="work-media work-media--reel" aria-label={`Watch ${name} reel`}>
            <img className="work-reel-backdrop" src={media.poster} alt="" loading="lazy" decoding="async" />
            <img className="work-reel-poster" src={media.poster} alt="" loading="lazy" decoding="async" />
            <span className="work-play"><Play size={16} fill="currentColor" /> Watch reel</span>
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="work-reel-overlay" />
          <Dialog.Content className="work-reel-dialog" aria-describedby={undefined}>
            <Dialog.Title>{name}</Dialog.Title>
            <Dialog.Close aria-label="Close reel"><X size={22} aria-hidden="true" /></Dialog.Close>
            <video src={media.src} poster={media.poster} controls playsInline autoPlay preload="none" aria-label={`${name} reel`} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  return (
    <div className={`work-media work-media--${media.type}`}>
      <img
        src={useFallback ? media.fallbackSrc : media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => {
          if (media.fallbackSrc && !useFallback) setUseFallback(true);
          else setImageFailed(true);
        }}
      />
    </div>
  );
}

export default function PortfolioCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="work-card">
      <ProjectArtwork project={project} />
      <div className="work-card-body">
        <p className="work-industry">{project.industry}</p>
        <h3>{project.name}</h3>
        <div className="work-deliverables">
          <p>Services provided</p>
          <ul role="list">
            {project.services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </div>
        {project.website && (
          <a className="work-site-link" href={project.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} website (opens in a new tab)`}>
            Visit website <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
