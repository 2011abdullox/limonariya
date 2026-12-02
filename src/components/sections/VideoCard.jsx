import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Film, Play } from 'lucide-react';
import CornerOrnaments from '../ui/CornerOrnaments';

export default function VideoCard({ video, onSelect, index = 0 }) {
  const [posterError, setPosterError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(video)}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.3) }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      className="luxury-card group rounded-2xl p-3 text-left w-full cursor-pointer"
      aria-label={`${video.title} videosini ko'rish`}
    >
      <CornerOrnaments />

      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#E8C766]/30 bg-[#071F18]">
        {!posterError && video.poster ? (
          <img
            src={video.poster}
            alt={video.title}
            loading="lazy"
            onError={() => setPosterError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0B3D2E] via-[#082B20] to-[#071F18] text-[#E8C766]/70">
            <Film className="w-9 h-9" aria-hidden="true" />
            <span className="text-xs text-[#F5EBC8]/65 px-4 text-center">
              Limonaria Video
            </span>
          </div>
        )}

        {/* Qoraytirilgan qatlam va oltin Play tugmasi */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-gradient-to-b from-[#F5D77A] to-[#C9A227] text-[#071F18] flex items-center justify-center shadow-gold-strong transition-transform duration-200 group-hover:scale-110">
            <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      <h3 className="mt-3 px-1 pb-1 font-serif text-base sm:text-lg text-[#F5EBC8] group-hover:text-[#E8C766] transition-colors line-clamp-2">
        {video.title}
      </h3>
    </motion.button>
  );
}
