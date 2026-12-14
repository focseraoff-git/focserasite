import ServiceBookingDetails from '../src/components/ServiceBookingDetails';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { ThemeProvider } from '../src/context/ThemeContext';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import Home from '../src/pages/Home';
import Work from '../src/pages/Work';
import About from '../src/pages/About';
import Contact from '../src/pages/Contact';
import Studios from '../src/pages/divisions/Studios';
import Media from '../src/pages/divisions/Media';
import Events from '../src/pages/divisions/Events';
import Interiors from '../src/pages/divisions/Interiors';
import Web from '../src/pages/divisions/Web';
import Marketing from '../src/pages/divisions/Marketing';
import Privacy from '../src/pages/Privacy';
import Terms from '../src/pages/Terms';
import Refund from '../src/pages/Refund';
import Download from '../src/pages/Download';
import FAQ from '../src/pages/FAQ';
const pages = {'/faq': FAQ, '/': Home, '/work': Work, '/about': About, '/contact': Contact, '/studios': Studios,
  '/media': Media, '/events': Events, '/interiors': Interiors, '/web': Web,
  '/marketing': Marketing, '/privacy': Privacy, '/terms': Terms,
  '/refund-policy': Refund, '/download': Download};
export function render(path: keyof typeof pages) {
  const Page = pages[path];
  if (!Page) throw new Error(`No prerender component for ${path}`);
  const customPages = ['/', '/work', '/about', '/studios', '/events', '/web', '/marketing', '/interiors'];
  return renderToString(<ThemeProvider><StaticRouter location={path}>
    <div className={`premium-site min-h-screen p-route-${path.split('/')[1] || 'home'}`} id="top">
      <a href="#page-content" className="p-skip-link">Skip to content</a>
      <Navbar />
      <main id="page-content" tabIndex={-1} className={customPages.includes(path) ? undefined : `premium-legacy ${/^\/(privacy|terms|refund)/.test(path) ? 'p-legal' : ''} ${['/media'].includes(path) ? 'p-light-experience' : ''}`}>
        <Page />
        <ServiceBookingDetails />
      </main>
      <Footer />
    </div>
  </StaticRouter></ThemeProvider>);
}
