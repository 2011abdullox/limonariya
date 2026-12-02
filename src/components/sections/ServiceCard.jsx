import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bus,
  Camera,
  Car,
  Home,
  Mic,
  Music,
  Send,
  Sparkles,
} from 'lucide-react';
import CornerOrnaments from '../ui/CornerOrnaments';
import Button from '../ui/Button';
import { buildTelegramLink } from '../../utils/telegramLink';

const SERVICE_ICONS = {
  avtobus: Bus,
  mers: Car,
  vito: Car,
  bezak: Home,
  karnay: Music,
  foto: Camera,
  sanatkor: Mic,
  raqqosa: Sparkles,
};

export default function ServiceCard({ service, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const FallbackIcon = SERVICE_ICONS[service.id] || Sparkles;

  const telegramHref = buildTelegramLink(
    `Assalomu alaykum, ${service.title} xizmati narxini bilmoqchiman`
  );

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      className="luxury-card rounded-2xl p-3.5 flex flex-col justify-between max-w-[290px] w-full mx-auto"
    >
      <CornerOrnaments />

      <div>
        {/* Kichik rasm ramkasi (~260x150 px) */}
        <div className="relative w-full h-[150px] rounded-xl overflow-hidden border border-[#E8C766]/35 bg-[#071F18]">
          {!imgError && service.image ? (
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0B3D2E] to-[#071F18] text-[#E8C766]/85 px-3 text-center">
              <FallbackIcon className="w-8 h-8" aria-hidden="true" />
              <span className="text-xs text-[#F5EBC8]/70">{service.title}</span>
            </div>
          )}
        </div>

        <h3 className="mt-3.5 mb-3 font-serif text-base sm:text-lg text-[#F5EBC8] text-center leading-snug min-h-[2.75rem] flex items-center justify-center">
          {service.title}
        </h3>
      </div>

      <Button
        as="a"
        href={telegramHref}
        target="_blank"
        rel="noopener noreferrer"
        variant="outline"
        size="sm"
        className="w-full"
      >
        <Send className="w-4 h-4" />
        <span>Narxini so'rash</span>
      </Button>
    </motion.article>
  );
}
