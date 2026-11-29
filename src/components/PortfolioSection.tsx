import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, Sparkles } from "lucide-react";
import birthdayReel from "../assets/yoshnareel.mp4";
import "../design/portfolio.css";

type PortfolioItem =
  | {
    kind: "brand";
    name: string;
    category: string;
    detail: string;
    image: string;
    alt: string;
    art: string;
    href?: string;
    action?: string;
    video?: string;
  }
  | {
    kind: "event";
    name: string;
    category: string;
    art: string;
    indexLabel: string;
    video?: string;
    image?: string;
    fallbackImage?: string;
  };

const portfolioItems: PortfolioItem[] = [
  {
    kind: "brand",
    name: "Xpressnurse",
    category: "Healthcare · Branding & digital",
    detail: "A caring identity, thoughtful website and offline marketing design.",
    image: "/images/portfolio/xpressnurse-preview.png",
    alt: "Xpressnurse website preview",
    art: "xpress",
    href: "https://xpressnurse.in",
    action: "Visit website",
  },
  {
    kind: "brand",
    name: "Sree Meenakshi",
    category: "Fabrication · Logo, website & branding",
    detail: "A confident identity and digital home for a name built on craft.",
    image: "/images/portfolio/sree-meenakshi-preview.png",
    alt: "Sree Meenakshi Fabricators website preview",
    art: "meenakshi",
    href: "https://sree-menakshi-fabrications.vercel.app/",
    action: "Visit website",
  },
  {
    kind: "brand",
    name: "Bhoomera Realty",
    category: "Real estate · Rebrand, website & social",
    detail: "A new logo and digital presence with room for growth.",
    image: "/images/portfolio/bhoomera-preview.png",
    alt: "Bhoomera Realty website preview",
    art: "bhoomera",
    href: "https://bhoomerarealty.com",
    action: "Visit website",
  },
  {
    kind: "brand",
    name: "Real View Properties",
    category: "Real estate · Social media",
    detail: "Property stories made to catch the eye and earn a second look.",
    image: "",
    alt: "",
    art: "realview",
    video: "/images/portfolio/real-view-reel.mp4",
  },
  {
    kind: "event",
    name: "A birthday to remember",
    category: "Birthday · Full event management",
    art: "birthday",
    indexLabel: "01",
    video: birthdayReel,
  },
  {
    kind: "event",
    name: "A little one on the way",
    category: "Baby shower · Décor & celebration",
    art: "baby",
    indexLabel: "02",
    image: "https://lh3.googleusercontent.com/d/1Sg_mdPuSguD5JAuR6fb-x5Ak9es5wsEE=w1600",
    fallbackImage: "https://drive.google.com/uc?export=view&id=1Sg_mdPuSguD5JAuR6fb-x5Ak9es5wsEE",
  },
  {
    kind: "event",
    name: "A beautiful first meal",
    category: "Annaprasanna · Event photography",
    art: "anna",
    indexLabel: "03",
    image: "https://lh3.googleusercontent.com/d/1GcZ0StRcdE3cfxg__2QvlatguL5_don2=w1600",
    fallbackImage: "https://drive.google.com/uc?export=view&id=1GcZ0StRcdE3cfxg__2QvlatguL5_don2",
  },
];

function BrandArtwork({ item, index }: { item: Extract<PortfolioItem, { kind: "brand" }>; index: number }) {
  const domain = item.href ? item.href.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";
  return (
    <div className={`portfolio-art portfolio-art--${item.art}${item.video ? " portfolio-art--reel" : " portfolio-art--landscape"}`}>
      {item.video && (
        <video
          className="portfolio-reel"
          src={item.video}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="metadata"
          onPause={(e) => { e.currentTarget.play().catch(() => {}); }}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            e.currentTarget.play().catch(() => {});
          }}
          aria-label={`${item.name} social media reel`}
        />
      )}
      {item.image ? (
        <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
      ) : !item.video ? (
        <div className="portfolio-brandmark">
          {item.art === "bhoomera" && <span className="bhoomera-symbol" aria-hidden="true">B</span>}
          <span>{item.name}</span>
          {item.art === "bhoomera" && <small>HOMES THAT HOLD PROMISE</small>}
        </div>
      ) : null}
      {domain && !item.video && (
        <>
          <div className="portfolio-web-preview" aria-hidden="true">
            <iframe
              src={item.href}
              title={`${item.name} live website preview`}
              loading="lazy"
              tabIndex={-1}
            />
          </div>
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="portfolio-web-pill"
            aria-label={`Open ${item.name} website`}
          >
            <span>{domain}</span>
            <ArrowUpRight size={13} />
          </a>
        </>
      )}
      <span className="portfolio-art-index">0{index + 1}</span>
    </div>
  );
}

function PortfolioCard({ item, index }: { item: PortfolioItem; index: number }) {
  if (item.kind === "brand") {
    const isReel = Boolean(item.video);
    return (
      <article className={`portfolio-row-card ${isReel ? "portfolio-row-card--reel" : "portfolio-row-card--landscape"}`}>
        <BrandArtwork item={item} index={index} />
        <div className="portfolio-card-copy">
          <div>
            <span className="portfolio-card-category">{item.category}</span>
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
          </div>
          {item.href && (
            <a href={item.href} target="_blank" rel="noreferrer" aria-label={`${item.action}: ${item.name}`}>
              <ArrowUpRight size={19} />
            </a>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className={`portfolio-row-card portfolio-row-card--reel portfolio-event-card--${item.art}`}>
      {item.video ? (
        <video
          className="portfolio-event-video"
          src={item.video}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="metadata"
          onPause={(e) => { e.currentTarget.play().catch(() => {}); }}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            e.currentTarget.play().catch(() => {});
          }}
          aria-label={`${item.name} film`}
        />
      ) : item.image ? (
        <div className="portfolio-event-photo">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const img = e.currentTarget;
              if (item.fallbackImage && img.src !== item.fallbackImage) {
                img.src = item.fallbackImage;
              }
            }}
          />
        </div>
      ) : (
        <div className="portfolio-event-art" aria-hidden="true">
          <span className="event-art-number">{item.indexLabel}</span>
          <Sparkles className="event-sparkle" size={24} strokeWidth={1.2} />
          {item.art === "baby" && <Heart className="event-heart" size={34} strokeWidth={1.1} />}
          <span className="event-art-word">{item.art === "baby" ? "oh, baby" : item.art === "lagna" ? "two become" : "a little"}</span>
          <span className="event-art-word event-art-word--second">{item.art === "baby" ? "on the way" : item.art === "lagna" ? "a forever" : "more love"}</span>
        </div>
      )}
      <div className="portfolio-event-copy">
        <span>{item.category}</span>
        <h3>{item.name}</h3>
      </div>
    </article>
  );
}

export default function PortfolioSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const hoverDirRef = useRef<-1 | 0 | 1>(0);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const impulseRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const updateHalfWidth = () => {
      halfWidthRef.current = group.getBoundingClientRect().width;
    };
    updateHalfWidth();

    const ro = new ResizeObserver(updateHalfWidth);
    ro.observe(group);

    const videos = Array.from(track.querySelectorAll("video"));
    videos.forEach((video) => {
      video.muted = true;
      video.loop = true;
      video.play().catch(() => {});
    });

    let rafId = 0;
    let lastTime = performance.now();
    let velocity = 55;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const half = halfWidthRef.current;
      if (half > 0) {
        const dir = hoverDirRef.current;
        const targetVelocity = dir === 0 ? 55 : dir * 420;
        velocity += (targetVelocity - velocity) * Math.min(1, dt * 10);

        let stepDelta = velocity * dt;
        if (Math.abs(impulseRef.current) > 0.5) {
          const impulseStep = impulseRef.current * Math.min(1, dt * 10);
          stepDelta += impulseStep;
          impulseRef.current -= impulseStep;
        } else {
          impulseRef.current = 0;
        }

        let next = offsetRef.current + stepDelta;
        if (next >= half) next -= half;
        if (next < 0) next += half;
        offsetRef.current = next;

        track.style.transform = `translate3d(${-next}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const nudge = (direction: -1 | 1) => {
    impulseRef.current += direction * 340;
  };

  return (
    <section className="portfolio-showcase" aria-labelledby="portfolio-title">
      <div className="p-container">
        <div className="portfolio-heading">
          <div>
            <span className="p-eyebrow">A selection of our work</span>
            <h2 id="portfolio-title">Good work.<br /><em>Good stories.</em></h2>
          </div>
          <p>Brands with a point of view. Celebrations full of feeling. A few things we’re proud to have brought to life.</p>
        </div>

        <div className="portfolio-subheading">
          <span>BRANDS, WEBSITES &amp; CELEBRATIONS</span>
          <span>Built to make an impression</span>
        </div>
      </div>

      <div className="portfolio-marquee-shell">
        <button
          type="button"
          className="portfolio-nav-btn portfolio-nav-btn--left"
          aria-label="Scroll portfolio left"
          onMouseEnter={() => { hoverDirRef.current = -1; }}
          onMouseLeave={() => { hoverDirRef.current = 0; }}
          onClick={() => nudge(-1)}
        >
          <ChevronLeft size={22} />
        </button>

        <div className="portfolio-marquee" aria-label="Selected Focsera work">
          <div ref={trackRef} className="portfolio-marquee-track">
            <div ref={groupRef} className="portfolio-marquee-group">
              {portfolioItems.map((item, index) => (
                <PortfolioCard key={`primary-${item.name}`} item={item} index={index} />
              ))}
            </div>
            <div className="portfolio-marquee-group" aria-hidden="true">
              {portfolioItems.map((item, index) => (
                <PortfolioCard key={`loop-${item.name}`} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="portfolio-nav-btn portfolio-nav-btn--right"
          aria-label="Scroll portfolio right"
          onMouseEnter={() => { hoverDirRef.current = 1; }}
          onMouseLeave={() => { hoverDirRef.current = 0; }}
          onClick={() => nudge(1)}
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}
