import { playStoreUrl } from '../seo/publicPages.mjs';
export default function Download() {
  return <main className="p-container" style={{ padding: '8rem 1.5rem' }}><nav aria-label="Breadcrumb"><a href="/">Home</a> / Download</nav><h1>Download the Focsera app</h1><p>Explore services and manage bookings with the official Focsera Android app.</p><p><a href={playStoreUrl} target="_blank" rel="noopener noreferrer">Get Focsera on Google Play</a></p><p>You can also <a href="/contact">contact Focsera</a> through the website.</p></main>;
}
