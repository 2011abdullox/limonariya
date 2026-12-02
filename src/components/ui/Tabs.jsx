import { motion } from 'framer-motion';

export default function Tabs({ items, activeId, onChange, layoutId = 'active-tab-line' }) {
  return (
    <div
      role="tablist"
      aria-label="Menyu turlari"
      className="flex flex-wrap gap-2 sm:gap-3 border-b border-[#E8C766]/20 pb-2"
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={`relative min-h-[44px] px-4 py-2 rounded-xl text-sm sm:text-base font-medium transition-colors duration-200 ${
              isActive
                ? 'text-[#071F18] bg-gradient-to-b from-[#F5D77A] to-[#C9A227] shadow-gold'
                : 'text-[#F5EBC8]/85 bg-[#071F18]/60 border border-[#E8C766]/25 hover:border-[#E8C766]/60 hover:text-[#E8C766]'
            }`}
          >
            <span className="relative z-10">{item.label}</span>
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute -bottom-[10px] left-3 right-3 h-[2.5px] rounded-full bg-[#E8C766]"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
