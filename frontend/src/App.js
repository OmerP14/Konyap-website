import "@/App.css";
import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import PageTransition from "@/components/PageTransition";
import HomePage from "@/pages/HomePage";
import {
  loadAboutPage,
  loadServicesPage,
  loadProjectsPage,
  loadProjectDetailPage,
  loadContactPage,
  loadDreamsPage,
  warmRouteChunks,
  preloadRouteImages,
  warmHeroImages,
} from "@/lib/pageLoaders";

const AboutPage = lazy(loadAboutPage);
const ServicesPage = lazy(loadServicesPage);
const ProjectsPage = lazy(loadProjectsPage);
const ProjectDetailPage = lazy(loadProjectDetailPage);
const ContactPage = lazy(loadContactPage);
const DreamsPage = lazy(loadDreamsPage);

const PageFallback = () => null;

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/hakkimizda"
          element={
            <PageTransition>
              <Suspense fallback={<PageFallback />}>
                <AboutPage />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/hizmetler"
          element={
            <PageTransition>
              <Suspense fallback={<PageFallback />}>
                <ServicesPage />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/projeler"
          element={
            <PageTransition>
              <Suspense fallback={<PageFallback />}>
                <ProjectsPage />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/projeler/:projectId"
          element={
            <PageTransition>
              <Suspense fallback={<PageFallback />}>
                <ProjectDetailPage />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/iletisim"
          element={
            <PageTransition>
              <Suspense fallback={<PageFallback />}>
                <ContactPage />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/dreams"
          element={
            <PageTransition>
              <Suspense fallback={<PageFallback />}>
                <DreamsPage />
              </Suspense>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  useEffect(() => {
    preloadRouteImages();

    // Diğer hero görsellerini 300ms sonra ısıt — ilk hero'nun önceliğini koru
    const warmImagesId = window.setTimeout(warmHeroImages, 300);

    let idleId;
    let timeoutId;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(() => warmRouteChunks(), { timeout: 3000 });
    } else {
      timeoutId = window.setTimeout(warmRouteChunks, 2500);
    }

    return () => {
      window.clearTimeout(warmImagesId);
      if (idleId && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <AnimatedRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
