import { motion, useReducedMotion } from 'framer-motion';

export default function PageHeader({ title, subtitle }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="text-center mb-8 sm:mb-10">
      <motion.h1
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="font-serif text-3xl sm:text-4xl md:text-[42px] font-bold gold-text tracking-wide leading-tight"
      >
        {title}
      </motion.h1>

      {/* Sahifa sarlavhasi ostidagi oltin nurli chiziq */}
      <div className="mt-3 flex items-center justify-center">
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="h-[2px] w-36 sm:w-48 rounded-full bg-gradient-to-r from-transparent via-[#E8C766] to-transparent relative overflow-hidden"
        >
          {!prefersReducedMotion && (
            <motion.span
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />
          )}
        </motion.div>
      </div>

      {subtitle && (
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-3 text-sm sm:text-base text-[#F5EBC8]/80 max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </header>
  );
}
