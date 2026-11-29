import { useLocation } from 'react-router-dom';
const briefs: Record<string, string> = {
  '/studios': 'Share your shoot type, preferred date, location, intended image use and editing requirements.',
  '/media': 'Share your audience, content formats, channels, reference material and publishing schedule.',
  '/events': 'Share your event date, venue, guest count, decoration preferences and budget.',
  '/interiors': 'Share your property location, rooms, measurements, style references and budget.',
  '/web': 'Share your business goals, required pages or app screens, integrations and launch date.',
  '/marketing': 'Share your business, audience, campaign goals, preferred channels and available brand material.',
};
export default function ServiceBookingDetails() {
  const { pathname } = useLocation();
  const brief = briefs[pathname];
  if (!brief) return null;
  return <section className="p-section p-container p-booking-details" aria-labelledby="booking-details-title">
    <div className="p-section-heading"><div><span className="p-eyebrow">Prepare your enquiry</span><h2 id="booking-details-title">Before you confirm your project</h2></div><p>{brief}</p></div>
    <div className="p-grid-3">
      <article><h3>Scope and exclusions</h3><p>Ask for a written list of deliverables, revisions, materials and support. Confirm any travel, third-party fees, additional work and other exclusions.</p></article>
      <article><h3>Location and availability</h3><p>We serve Hyderabad. Confirm availability for your exact location and dates, whether remote delivery is suitable, and whether a site visit is required before booking.</p></article>
      <article><h3>Quotation and booking</h3><p>Confirm the final price, taxes, payment schedule, delivery dates and cancellation terms. Review the agreed scope before making a payment.</p></article>
    </div>
    <p className="p-faq-contact"><a href="/contact">Send your project brief</a> or read our <a href="/faq">booking FAQs</a> and <a href="/refund-policy">cancellation and refund policy</a>.</p>
  </section>;
}
