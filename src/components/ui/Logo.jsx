import { useState } from 'react';
import { Crown, UtensilsCrossed } from 'lucide-react';

export default function Logo({ className = '', size = 'lg' }) {
  const [imgFailed, setImgFailed] = useState(false);

  const widthClasses =
    size === 'sm'
      ? 'w-44 sm:w-52'
      : 'w-[80vw] max-w-[420px]';

  if (!imgFailed) {
    return (
      <div className={`mx-auto flex items-center justify-center ${widthClasses} ${className}`}>
        <img
          src="/logo.png"
          alt="Limonaria Restaurant logotipi"
          onError={() => setImgFailed(true)}
          className="w-full h-auto object-contain logo-glow select-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`mx-auto flex flex-col items-center justify-center text-center select-none logo-glow px-6 py-7 rounded-2xl border border-[#E8C766]/35 bg-[#071F18]/55 backdrop-blur-sm ${widthClasses} ${className}`}
    >
      <div className="flex items-center justify-center gap-2 mb-2 text-[#E8C766]">
        <Crown className="w-9 h-9 sm:w-11 sm:h-11 stroke-[1.75]" aria-hidden="true" />
      </div>
      <div className="flex items-center justify-center gap-2.5 mb-3 text-[#C9A227]/90">
        <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#E8C766]" />
        <UtensilsCrossed className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
        <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#E8C766]" />
      </div>
      <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.14em] gold-text leading-tight">
        LIMONARIA
      </span>
      <span className="mt-1.5 text-[11px] sm:text-xs font-medium tracking-[0.42em] text-[#E8C766]/90 uppercase">
        RESTAURANT
      </span>
    </div>
  );
}
