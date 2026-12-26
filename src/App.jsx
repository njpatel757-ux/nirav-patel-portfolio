import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { useEffect, lazy, Suspense } from 'react';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollProgress from './components/common/ScrollProgress';
import LazyLoader from './components/common/LazyLoader';
import ErrorBoundary from './components/common/ErrorBoundary';
import { PerformanceMonitor } from './components/common/PerformanceMonitor';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const RestaurantWebsite = lazy(() => import('./pages/projects/RestaurantWebsite'));
const MedicalClinic = lazy(() => import('./pages/projects/MedicalClinic'));
const EcommerceStore = lazy(() => import('./pages/projects/EcommerceStore'));
const AdminDashboard = lazy(() => import('./pages/projects/AdminDashboard'));
const SaasLanding = lazy(() => import('./pages/projects/SaasLanding'));
const RestaurantDemo = lazy(() => import('./pages/demos/RestaurantDemo'));
const MedicalClinicDemo = lazy(() => import('./pages/demos/MedicalClinicDemo'));
const EcommerceDemo = lazy(() => import('./pages/demos/EcommerceDemo'));
const AdminDashboardDemo = lazy(() => import('./pages/demos/AdminDashboardDemo'));
const SaasLandingDemo = lazy(() => import('./pages/demos/SaasLandingDemo'));
const RestaurantAdminLogin = lazy(() => import('./pages/demos/RestaurantAdminLogin'));
const RestaurantAdminDashboard = lazy(() => import('./pages/demos/RestaurantAdminDashboard'));
const MedicalAdminLogin = lazy(() => import('./pages/demos/MedicalAdminLogin'));
const MedicalAdminDashboard = lazy(() => import('./pages/demos/MedicalAdminDashboard'));
const EcommerceAdminLogin = lazy(() => import('./pages/demos/EcommerceAdminLogin'));
const EcommerceAdminDashboard = lazy(() => import('./pages/demos/EcommerceAdminDashboard'));
const LuxuryShowroom = lazy(() => import('./pages/projects/LuxuryShowroom'));
const LuxuryShowroomDemo = lazy(() => import('./pages/demos/LuxuryShowroomDemo'));
const DiamondAtelier = lazy(() => import('./pages/projects/DiamondAtelier'));
const DiamondAtelierDemo = lazy(() => import('./pages/demos/DiamondAtelierDemo'));
const IronVault = lazy(() => import('./pages/projects/IronVault'));
const IronVaultDemo = lazy(() => import('./pages/demos/IronVaultDemo'));
const AuraEstates = lazy(() => import('./pages/projects/AuraEstates'));
const AuraEstatesDemo = lazy(() => import('./pages/demos/AuraEstatesDemo'));
const VeloceAI = lazy(() => import('./pages/projects/VeloceAI'));
const VeloceAIDemo = lazy(() => import('./pages/demos/VeloceAIDemo'));
const SunVolt = lazy(() => import('./pages/projects/SunVolt'));
const SunVoltDemo = lazy(() => import('./pages/demos/SunVoltDemo'));
const KalaAtelier = lazy(() => import('./pages/projects/KalaAtelier'));
const KalaAtelierDemo = lazy(() => import('./pages/demos/KalaAtelierDemo'));
const GlobalPath = lazy(() => import('./pages/projects/GlobalPath'));
const GlobalPathDemo = lazy(() => import('./pages/demos/GlobalPathDemo'));
const VedaRoots = lazy(() => import('./pages/projects/VedaRoots'));
const VedaRootsDemo = lazy(() => import('./pages/demos/VedaRootsDemo'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top instantly on route change
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Also scroll any scrollable containers to top
    document.querySelectorAll('[data-scroll-container]').forEach(el => {
      el.scrollTop = 0;
    });
  }, [pathname]);

  return null;
}

function App() {
  const location = useLocation();
  const isDemoPage = location.pathname.startsWith('/demos/');
  const isProjectCaseStudy = location.pathname.startsWith('/projects/') && location.pathname !== '/projects' && !['/projects/luxury-showroom', '/projects/diamond-atelier', '/projects/ironvault-gym', '/projects/aura-estates', '/projects/veloce-ai', '/projects/sunvolt-solar', '/projects/kala-atelier', '/projects/globalpath-overseas', '/projects/vedaroots'].includes(location.pathname);
  const isMedicalCaseStudy = location.pathname === '/projects/medical-clinic';
  const isDarkDemo = location.pathname.startsWith('/demos/luxury-showroom') || location.pathname.startsWith('/demos/diamond-atelier') || location.pathname.startsWith('/demos/ironvault-gym') || location.pathname.startsWith('/demos/aura-estates') || location.pathname.startsWith('/demos/veloce-ai') || location.pathname.startsWith('/demos/sunvolt-solar') || location.pathname.startsWith('/demos/kala-atelier') || location.pathname.startsWith('/demos/globalpath-overseas') || location.pathname.startsWith('/demos/vedaroots');
  const isLightPage = (isDemoPage && !isDarkDemo) || isProjectCaseStudy;

  return (
    <HelmetProvider>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
          <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
          {import.meta.env.DEV && <PerformanceMonitor />}
          <div className={`min-h-screen flex flex-col overflow-x-clip ${isLightPage ? 'light-page bg-white text-gray-900' : 'bg-[#090C15] text-slate-100'}`}>
            {!isDemoPage && <ScrollProgress />}
            {!isDemoPage && <Navbar />}
            <main className="flex-grow">
              <ErrorBoundary>
                <Suspense fallback={<LazyLoader />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/projects/restaurant-website" element={<RestaurantWebsite />} />
                    <Route path="/projects/medical-clinic" element={<MedicalClinic />} />
                    <Route path="/projects/ecommerce-store" element={<EcommerceStore />} />
                    <Route path="/projects/admin-dashboard" element={<AdminDashboard />} />
                    <Route path="/projects/saas-landing" element={<SaasLanding />} />
                    <Route path="/projects/luxury-showroom" element={<LuxuryShowroom />} />
                    <Route path="/demos/luxury-showroom/*" element={<LuxuryShowroomDemo />} />
                    <Route path="/projects/diamond-atelier" element={<DiamondAtelier />} />
                    <Route path="/demos/diamond-atelier/*" element={<DiamondAtelierDemo />} />
                    <Route path="/projects/ironvault-gym" element={<IronVault />} />
                    <Route path="/demos/ironvault-gym/*" element={<IronVaultDemo />} />
                    <Route path="/projects/aura-estates" element={<AuraEstates />} />
                    <Route path="/demos/aura-estates/*" element={<AuraEstatesDemo />} />
                    <Route path="/projects/veloce-ai" element={<VeloceAI />} />
                    <Route path="/demos/veloce-ai/*" element={<VeloceAIDemo />} />
                    <Route path="/projects/sunvolt-solar" element={<SunVolt />} />
                    <Route path="/demos/sunvolt-solar/*" element={<SunVoltDemo />} />
                    <Route path="/projects/kala-atelier" element={<KalaAtelier />} />
                    <Route path="/demos/kala-atelier/*" element={<KalaAtelierDemo />} />
                    <Route path="/projects/globalpath-overseas" element={<GlobalPath />} />
                    <Route path="/demos/globalpath-overseas/*" element={<GlobalPathDemo />} />
                    <Route path="/projects/vedaroots" element={<VedaRoots />} />
                    <Route path="/demos/vedaroots/*" element={<VedaRootsDemo />} />
                    <Route path="/demos/restaurant/*" element={<RestaurantDemo />} />
                    <Route path="/demos/restaurant-admin-login" element={<RestaurantAdminLogin />} />
                    <Route path="/demos/restaurant-admin" element={<RestaurantAdminDashboard />} />
                    <Route path="/demos/medical-clinic/*" element={<MedicalClinicDemo />} />
                    <Route path="/demos/medical-admin-login" element={<MedicalAdminLogin />} />
                    <Route path="/demos/medical-admin" element={<MedicalAdminDashboard />} />
                    <Route path="/demos/ecommerce/*" element={<EcommerceDemo />} />
                    <Route path="/demos/ecommerce-admin-login" element={<EcommerceAdminLogin />} />
                    <Route path="/demos/ecommerce-admin" element={<EcommerceAdminDashboard />} />
                    <Route path="/demos/admin-dashboard" element={<AdminDashboardDemo />} />
                    <Route path="/demos/saas-landing" element={<SaasLandingDemo />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
            </main>
            {!isDemoPage && (
              <div className={isMedicalCaseStudy ? 'lg:ml-80' : ''}>
                <Footer />
              </div>
            )}
          </div>
        </CartProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;
