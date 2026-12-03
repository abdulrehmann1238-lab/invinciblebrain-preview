import React, { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { BrainHealth } from './pages/BrainHealth';
import { Research } from './pages/Research';
import { Insights } from './pages/Insights';
import { Article } from './pages/Article';
import { Resources } from './pages/Resources';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

const LOADER_SESSION_KEY = 'invincible_brain_intro_seen';

export const App: React.FC = () => {
  const [showLoader, setShowLoader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const seen = window.sessionStorage.getItem(LOADER_SESSION_KEY);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return !seen && !reduced;
    } catch {
      return false;
    }
  });

  const handleLoaderComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setShowLoader(false);
  }, []);

  return (
    <BrowserRouter>
      {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}

      <ScrollToTop />

      <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:bg-forest focus:text-ivory focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/brain-health" element={<BrainHealth />} />
            <Route path="/research" element={<Research />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<Article />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
};

export default App;
