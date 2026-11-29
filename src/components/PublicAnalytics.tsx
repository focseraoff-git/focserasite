import { useEffect } from 'react';
import { publicPages } from '../seo/publicPages.mjs';
import { trackAppCtaClick, trackEnquiryClick } from '../lib/seoAnalytics';

// Emits nonpersonal events to existing listeners; does not add an analytics vendor.
export default function PublicAnalytics() {
  useEffect(() => {
    const click = (event: MouseEvent) => {
      const path = window.location.pathname.replace(/\/+$/, '') || '/';
      if (!Object.prototype.hasOwnProperty.call(publicPages, path)) return;
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      const url = new URL(target.href);
      if (url.hostname === 'play.google.com' && url.searchParams.get('id') === 'com.focsera.focsera') trackAppCtaClick(path, 'website');
      else if (url.hostname === 'wa.me') trackEnquiryClick('whatsapp', path);
      else if (url.protocol === 'mailto:') trackEnquiryClick('email', path);
      else if (url.protocol === 'tel:') trackEnquiryClick('phone', path);
      else if (url.origin === window.location.origin && url.pathname === '/contact' && path !== '/contact') trackEnquiryClick('contact_page', path);
    };
    document.addEventListener('click', click, { passive: true });
    return () => document.removeEventListener('click', click);
  }, []);
  return null;
}
