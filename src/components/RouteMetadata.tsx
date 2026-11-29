import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { publicPages, siteOrigin, structuredDataFor, serviceMetadata } from '../seo/publicPages.mjs';

// This is the only owner of document metadata during client navigation.
export default function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    let active = true;
    const path = pathname.replace(/\/+$/, '') || '/';
    const page = publicPages[path as keyof typeof publicPages];
    const apply = (title: string, description: string, indexable: boolean) => {
      if (!active) return;
      document.title = title;
      const meta = (attribute: string, key: string, content: string) => {
        let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
        if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, key); document.head.appendChild(element); }
        element.setAttribute('content', content);
      };
      const production = ['focsera.in', 'www.focsera.in'].includes(window.location.hostname);
      meta('name', 'robots', indexable && production ? 'index, follow' : 'noindex, follow');
      meta('name', 'description', description);
      for (const prefix of ['og', 'twitter']) {
        meta(prefix === 'og' ? 'property' : 'name', `${prefix}:title`, title);
        meta(prefix === 'og' ? 'property' : 'name', `${prefix}:description`, description);
        meta(prefix === 'og' ? 'property' : 'name', `${prefix}:image`, `${siteOrigin}/images/focsera-social.jpg`);
      }
      meta('property', 'og:url', `${siteOrigin}${path}`);
      let canonical = document.head.querySelector('link[rel="canonical"]');
      if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
      canonical.setAttribute('href', `${siteOrigin}${path}`);
      let structuredData = document.getElementById('focsera-site-structured-data');
      if (!structuredData) { structuredData = document.createElement('script'); structuredData.id = 'focsera-site-structured-data'; structuredData.setAttribute('type', 'application/ld+json'); document.head.appendChild(structuredData); }
      structuredData.textContent = JSON.stringify(structuredDataFor(path));
    };
    apply(page?.[0] || 'Focsera', page?.[1] || 'Explore Focsera services and support.', !!page);
    // Generated landing pages have individual metadata, but remain noindex until reviewed.
    const privateRoute = /^\/(login|account|booking|payment-success|verify|arenax)(\/|$)/.test(path);
    if (!page && !privateRoute && /^\/[a-z0-9-]+$/.test(path)) {
      void import('../data/seoPageData').then(({ seoPageDataMap }) => {
        const service = seoPageDataMap[path.slice(1)];
        if (service) { const [title, description] = serviceMetadata(service); apply(title, description, false); }
      });
    }
    return () => { active = false; };
  }, [pathname]);
  return null;
}
