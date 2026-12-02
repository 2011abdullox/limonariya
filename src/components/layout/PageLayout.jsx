import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import GoldBackground from './GoldBackground';
import Footer from './Footer';
import Button from '../ui/Button';

export default function PageLayout({ children }) {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const handleBackToMenu = () => {
    navigate('/', { state: { openMenu: true } });
  };

  return (
    <GoldBackground subtle>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7">
        <Button
          variant="outline"
          size="sm"
          onClick={handleBackToMenu}
          aria-label="Asosiy menyuga qaytish"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Menyuga qaytish</span>
        </Button>
      </div>

      <motion.main
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-10"
      >
        {children}
      </motion.main>

      <Footer />
    </GoldBackground>
  );
}
