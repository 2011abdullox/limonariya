import { motion, useReducedMotion } from 'framer-motion';

const SPARKLES = [
  { id: 1, left: '12%', size: 4, duration: 11, delay: 0 },
  { id: 2, left: '24%', size: 3, duration: 14, delay: 2 },
  { id: 3, left: '38%', size: 5, duration: 12, delay: 4 },
  { id: 4, left: '54%', size: 3, duration: 15, delay: 1 },
  { id: 5, left: '68%', size: 4, duration: 13, delay: 3.5 },
  { id: 6, left: '82%', size: 3, duration: 10, delay: 1.5 },
  { id: 7, left: '91%', size: 4, duration: 16, delay: 2.5 },
];

export default function GoldBackground({
  children,
  subtle = false,
  showSparkles = false,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`gold-bg ${subtle ? 'gold-bg-subtle' : ''} ${className}`}>
      {showSparkles && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          {SPARKLES.map((sparkle) => (
            <motion.span
              key={sparkle.id}
              style={{
                left: sparkle.left,
                width: sparkle.size,
                height: sparkle.size,
              }}
              initial={{ y: '105vh', opacity: 0 }}
              animate={{
                y: '-10vh',
                opacity: [0, 0.55, 0.3, 0],
              }}
              transition={{
                duration: sparkle.duration,
                delay: sparkle.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute rounded-full bg-[#F5D77A] shadow-[0_0_8px_rgba(245,215,122,0.8)]"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 min-h-screen flex flex-col">{children}</div>
    </div>
  );
}
