import { useEffect, useState } from 'react';

// Decorative motion never forces a video download on small screens or data saver.
export default function PromptXBackgroundVideo() {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const update = () => setPlay(desktop.matches && !motion.matches && !connection?.saveData && !['slow-2g', '2g'].includes(connection?.effectiveType || ''));
    update();
    desktop.addEventListener('change', update);
    motion.addEventListener('change', update);
    return () => { desktop.removeEventListener('change', update); motion.removeEventListener('change', update); };
  }, []);
  return <video src={play ? '/videos/promptx-background.mp4' : undefined} poster="/images/campaign/focsera-business.webp" autoPlay={play} loop muted playsInline preload="none" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.4]" />;
}
