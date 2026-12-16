import { useEffect, useRef } from "react";

// Keep the client site's desktop layout at every card size.
export default function LiveWebsite({ url, name, interactive }: {
  url: string;
  name: string;
  interactive: boolean;
}) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const node = frame.current;
    if (!node?.parentElement) return;
    const observer = new ResizeObserver(([entry]) => {
      node.style.transform = `scale(${entry.contentRect.width / 1280})`;
    });
    observer.observe(node.parentElement);
    return () => observer.disconnect();
  }, []);

  return (
    <iframe
      ref={frame}
      className="work-live-site"
      src={url}
      title={`${name} live website`}
      tabIndex={interactive ? 0 : -1}
      aria-hidden={!interactive}
      sandbox="allow-scripts allow-same-origin"
      referrerPolicy="no-referrer"
      onLoad={(event) => event.currentTarget.classList.add("is-loaded")}
      onError={(event) => event.currentTarget.classList.remove("is-loaded")}
    />
  );
}
