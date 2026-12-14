export const siteOrigin = 'https://www.focsera.in';
export const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.focsera.focsera';
export const publicPages = {
  '/faq': ['Frequently asked questions | Focsera', 'Find answers about Focsera enquiries, quotations, site visits, payments and booking preparation.'],
  '/': ['Creative services in Hyderabad | Focsera', 'Explore Focsera studios, event planning, interiors, website and app development in Hyderabad. Discuss your requirements and confirm availability before booking.'],
  '/about': ['About Focsera | Creative & professional services', 'Learn about Focsera and its platform connecting customers with creative and professional services.'],
  '/work': ['Our work | Focsera Portfolio', 'See the services Focsera delivered for each client across branding, websites, social media, event management and photography.'],
  '/contact': ['Contact & support | Focsera', 'Contact Focsera with service enquiries, project requirements and support questions.'],
  '/studios': ['Photography & studio services | Focsera', 'Explore photography and studio services for personal, business and event projects. Confirm deliverables, location and availability with Focsera.'],
  '/media': ['Creators & media services | Focsera', 'Explore creative content, video and media services. Discuss your brief, deliverables and quotation with Focsera.'],
  '/events': ['Event planning & decoration | Focsera', 'Explore event planning and decoration for celebrations and business events. Discuss your date, venue, guest count and budget with Focsera.'],
  '/interiors': ['Interior design & visualization | Focsera', 'Explore interior design, space planning and visualization. Discuss your property, scope, materials and project quotation with Focsera.'],
  '/web': ['Website & app development | Focsera', 'Explore website and app development for your business. Discuss features, design, integrations, delivery and support with Focsera.'],
  '/marketing': ['Marketing & creative services | Focsera', 'Discuss branding, content and marketing requirements for your business with Focsera.'],
  '/privacy': ['Privacy policy | Focsera', 'Read how Focsera handles personal information and privacy questions.'],
  '/terms': ['Terms of service | Focsera', 'Read the terms governing use of the Focsera website and services.'],
  '/refund-policy': ['Cancellation & refund policy | Focsera', 'Review Focsera cancellation and refund terms before booking a service.'],
  '/download': ['Download the Focsera Android app | Focsera', 'Download the official Focsera app from Google Play to explore services and manage bookings.'],
};

export function structuredDataFor(path) {
  const graph = [{ '@type': 'Organization', '@id': `${siteOrigin}/#organization`, name: 'Focsera', url: siteOrigin, logo: `${siteOrigin}/images/logos/logog.png`, email: 'info.focsera@gmail.com', telephone: '+919515803954', areaServed: { '@type': 'City', name: 'Hyderabad' } }];
  if (path === '/download') graph.push({ '@type': 'MobileApplication', name: 'Focsera', operatingSystem: 'Android', applicationCategory: 'LifestyleApplication', downloadUrl: playStoreUrl, url: `${siteOrigin}/download` });
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function serviceMetadata(page) {
  return [`${page.name} | Focsera`, page.bio || `Explore ${page.name} services with Focsera. Confirm availability, scope and pricing before booking.`];
}
