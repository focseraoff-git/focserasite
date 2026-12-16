import PublicAnalytics from './components/PublicAnalytics';
import ServiceBookingDetails from './components/ServiceBookingDetails';
// src/App.tsx
import React, { Suspense } from 'react';
import RouteMetadata from './components/RouteMetadata';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './design/premium.css';
import './design/grand.css';
import './design/mobile.css';
import './design/interiors.css';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Work from './pages/Work';
const FAQ = React.lazy(() => import('./pages/FAQ'));
const Download = React.lazy(() => import('./pages/Download'));
const About = React.lazy(() => import('./pages/About'));
const Mission = React.lazy(() => import('./pages/Mission'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Studios = React.lazy(() => import('./pages/divisions/Studios'));
const Media = React.lazy(() => import('./pages/divisions/Media'));
const Events = React.lazy(() => import('./pages/divisions/Events'));
const Web = React.lazy(() => import('./pages/divisions/Web'));
const Pilo = React.lazy(() => import('./pages/Pilo'));
const Interiors = React.lazy(() => import('./pages/divisions/Interiors'));
const Beyond = React.lazy(() => import('./pages/Labs/Labs'));
const Labs = React.lazy(() => import('./pages/divisions/Labs'));
const Marketing = React.lazy(() => import('./pages/divisions/Marketing'));
const SeoRoutes = React.lazy(() => import('./pages/seo/SeoRoutes'));


const Terms = React.lazy(() => import('./pages/Terms'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const ArenaXAppRoutes = React.lazy(() => import('./pages/ArenaX/App'));
const RefundPolicyPage = React.lazy(() => import('./pages/Refund'));
const TermsOfUsePage = React.lazy(() => import('./pages/TUse'));
const PaymentSuccess = React.lazy(() => import('./pages/PaymentSuccess'));

const Journey = React.lazy(() => import('./pages/journey'));
const Gallery = React.lazy(() => import('./pages/Gallery'));
const Login = React.lazy(() => import('./pages/Login'));
const Account = React.lazy(() => import('./pages/Account'));
const PromptX = React.lazy(() => import('./pages/PromptX'));
const VerifyPage = React.lazy(() => import('./pages/VerifyPage'));
const RefundCancellationPolicyPage = React.lazy(() => import('./pages/RPolicy'));
const PrivacyPolicyPage = React.lazy(() => import('./pages/PPolicy'));
const PackageBooking = React.lazy(() => import('./pages/PackageBooking'));
const BookingReview = React.lazy(() => import('./pages/BookingReview'));

function AppInner() {
  const location = useLocation();

  const hideLayoutOn = [
    "/arenax",
    "/arenax/",
    "/beyond",
    "/beyond/",
    "/labs",
    "/labs/",
  ];


  const shouldHideLayout = hideLayoutOn.some((path) =>
    location.pathname.startsWith(path)
  );

  const isBeyond = /^\/(beyond|labs)(\/|$)/.test(location.pathname);
  const customPages = ['/', '/work', '/about', '/mission', '/studios', '/events', '/web', '/marketing', '/pilo', '/interiors'];
  return (
    <div id="top" className={isBeyond ? 'min-h-screen' : `premium-site min-h-screen p-route-${location.pathname.split('/')[1] || 'home'}`}>
      {!isBeyond && <a href="#page-content" className="p-skip-link">Skip to content</a>}
      {isBeyond && <CustomCursor />}
      <ScrollToTop />
      <RouteMetadata />
      <PublicAnalytics />
      {/* Hide global navbar on ArenaX + Beyond by Focsera */}
      {!shouldHideLayout && <Navbar />}

      <div id="page-content" tabIndex={-1} className={!isBeyond && !customPages.includes(location.pathname) ? `premium-legacy ${/^\/(terms|privacy|refund|terms-of-use)/.test(location.pathname) ? 'p-legal' : ''} ${['/media','/product-services','/journey','/promptx','/ai-workshop'].includes(location.pathname) ? 'p-light-experience' : ''}` : undefined}>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center text-xl font-semibold text-gray-500">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/download" element={<Download />} />
          <Route path="/about" element={<About />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/studios" element={<Studios />} />
          <Route path="/media" element={<Media />} />
          <Route path="/events" element={<Events />} />
          <Route path="/web" element={<Web />} />
          <Route path="/product-services" element={<Navigate to="/pilo" replace />} />
          <Route path="/pilo" element={<Pilo />} />

          <Route path="/journey" element={<Journey />} />
          <Route path="/promptx" element={<PromptX />} />
          <Route path="/ai-workshop" element={<PromptX />} />
          <Route path="/gallery/:eventSlug" element={<Gallery />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
          <Route path="/verify/:userId" element={<VerifyPage />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/terms-of-use" element={<TermsOfUsePage />} />
          <Route path="/refund-cancellation-policy" element={<RefundCancellationPolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          {/* ArenaX nested routes */}
          <Route path="/arenax/*" element={<ArenaXAppRoutes />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />

          <Route path="/interiors" element={<Interiors />} />
          <Route path="/beyond" element={<Beyond />} />
          <Route path="/labs" element={<Navigate to="/beyond" replace />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/booking" element={<PackageBooking />} />
          <Route path="/booking/review" element={<BookingReview />} />
          <Route path="/*" element={<SeoRoutes />} />
        </Routes>
      </Suspense>
      <ServiceBookingDetails />
      </div>

      {/* Work keeps downloads in the navigation and footer to leave carousel controls clear. */}
      {location.pathname === '/beyond' || location.pathname.startsWith('/beyond') || location.pathname === '/labs' || location.pathname.startsWith('/labs') ? (
        <a
          href="https://wa.me/919515803954?text=Hi%20Focsera!%20I'm%20interested%20in%20Beyond%20by%20Focsera%20education%20programs,%20workshops,%20and%20school%20partnerships."
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-[110] flex items-center justify-center w-14 h-14 bg-[#C7EB49] hover:bg-[#bfe638] text-[#35102F] rounded-full shadow-[0_4px_20px_rgba(53,16,47,0.35)] border-2 border-[#35102F] transition-all duration-300 hover:scale-110 active:scale-95 group"
          aria-label="Chat on WhatsApp with Beyond by Focsera"
        >
          <span className="absolute inset-0 rounded-full bg-[#C7EB49]/40 animate-ping pointer-events-none" />
          <svg
            className="w-7 h-7 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.792-4.382 9.795-9.786.002-2.599-1.01-5.042-2.85-6.885-1.841-1.843-4.29-2.858-6.885-2.86-5.404 0-9.79 4.385-9.793 9.79-.001 1.76.499 3.248 1.446 4.832L2.1 21.944l5.547-1.455zm11.09-5.413c-.273-.137-1.62-.8-1.87-.892-.25-.09-.43-.137-.61.137-.18.273-.693.892-.85 1.07-.157.18-.314.202-.586.066-.273-.137-1.15-.423-2.19-1.353-.81-.72-1.357-1.61-1.516-1.884-.159-.273-.017-.42.12-.556.123-.122.273-.32.41-.48.136-.16.18-.272.27-.455.09-.183.046-.34-.022-.48-.069-.136-.61-1.477-.837-2.022-.22-.53-.443-.458-.61-.466-.157-.008-.337-.01-.518-.01-.18 0-.472.067-.72.337-.246.27-.94.92-.94 2.24 0 1.32.96 2.59 1.09 2.77.135.18 1.89 2.887 4.58 4.05.64.277 1.14.442 1.53.566.64.204 1.23.175 1.69.107.513-.077 1.62-.662 1.85-1.3.23-.637.23-1.186.16-1.3-.07-.11-.27-.2-.54-.337z" />
          </svg>
        </a>
      ) : (
        !shouldHideLayout && location.pathname !== '/work' && (
          <a
            href="https://play.google.com/store/apps/details?id=com.focsera.focsera"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-16 sm:bottom-6 right-4 sm:right-6 z-[110] flex items-center gap-2.5 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-focsera-primary hover:bg-blue-600 text-white rounded-full shadow-[0_4px_25px_rgba(11,95,255,0.4)] hover:shadow-[0_4px_35px_rgba(11,95,255,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 group font-sans font-semibold text-xs sm:text-sm"
            aria-label="Download Focsera App"
          >
            <span className="absolute inset-0 rounded-full bg-focsera-primary/30 animate-ping pointer-events-none" />
            <img src="/images/logos/logog.png" alt="Focsera" className="w-4 h-4 sm:w-5 sm:h-5 brightness-0 invert object-contain" />
            <span className="hidden xs:inline font-bold">Get App</span>
          </a>
        )
      )}

      {/* Hide global footer on ArenaX, Beyond by Focsera, etc. */}
      {!shouldHideLayout && <Footer />}
    </div>
  );


}


export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppInner />
      </Router>
    </ThemeProvider>
  );
}
