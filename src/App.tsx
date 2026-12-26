
import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Hero } from './components/hero/Hero';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { ServicesSection } from './components/services/ServicesSection';
import { AboutSection } from './components/about/AboutSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ContactSection } from './components/contact/ContactSection';
import { SkillsMarquee } from './components/common/SkillsMarquee';
import { LenisScroller } from './components/motion/LenisScroller';
import { Cursor } from './components/motion/Cursor';
import { PagePreloader } from './components/common/PagePreloader';

const CaseStudy = lazy(() =>
  import('./pages/CaseStudy').then((m) => ({ default: m.CaseStudy }))
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
);

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname !== '/' || !hash) return;
    const id = hash.replace('#', '');
    const timer = setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: -70, duration: 1 });
      } else {
        const y = target.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 80);

    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <LenisScroller>
      <PagePreloader />
      <Router>
        <ScrollToHash />
        <Cursor />
        <Layout>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <SkillsMarquee />
                  <AboutSection />
                  <ProjectsSection />
                  <ServicesSection />
                  <SkillsSection />
                  <ContactSection />
                </>
              }
            />
            <Route
              path="/projects/:slug"
              element={
                <Suspense
                  fallback={
                    <div
                      style={{
                        minHeight: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--bg-primary)',
                      }}
                    />
                  }
                >
                  <CaseStudy />
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Suspense
                  fallback={
                    <div
                      style={{
                        minHeight: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--bg-primary)',
                      }}
                    />
                  }
                >
                  <NotFound />
                </Suspense>
              }
            />
          </Routes>
        </Layout>
      </Router>
    </LenisScroller>
  );
}

export default App;

