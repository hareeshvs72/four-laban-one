import { useLayoutEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './views/components/Navbar';
import Footer from './views/components/Footer';
import HomePage from './views/pages/HomePage';
import OurNaturePage from './views/pages/OurNaturePage';
import DessertsPage from './views/pages/DessertsPage';
import StoreLocationPage from './views/pages/StoreLocationPage';

gsap.registerPlugin(ScrollTrigger);

/**
 * Resets scroll position synchronously BEFORE paint on every route transition
 * and clears/refreshes ScrollTrigger so no page ever inherits scroll offset
 * from the previous route.
 */
function RouteScrollReset() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    ScrollTrigger.clearScrollMemory();

    const frameId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route path="/our-nature" element={<OurNaturePage />} />
      <Route path="/desserts" element={<DessertsPage />} />
      <Route path="/store-location" element={<StoreLocationPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteScrollReset />
      <div className="flex min-h-screen flex-col bg-white text-brand-ink">
        <Navbar />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
