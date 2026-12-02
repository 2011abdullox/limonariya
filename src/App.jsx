import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import HomeSkeleton from './components/skeletons/HomeSkeleton';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Services from './pages/Services';
import Videos from './pages/Videos';
import Halls from './pages/Halls';
import Costs from './pages/Costs';
import NotFound from './pages/NotFound';
import { preloadInitialData } from './services/api';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/services" element={<Services />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/halls" element={<Halls />} />
        <Route path="/costs" element={<Costs />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const minWait = new Promise((resolve) => setTimeout(resolve, 1500));

    Promise.all([minWait, preloadInitialData()]).finally(() => {
      if (active) {
        setIsInitialLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />

        <AnimatePresence mode="wait">
          {isInitialLoading && <HomeSkeleton key="initial-loader" />}
        </AnimatePresence>

        {!isInitialLoading && (
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <AnimatedRoutes />
          </motion.div>
        )}
      </BrowserRouter>
    </MotionConfig>
  );
}
