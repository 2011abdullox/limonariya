import {
  Camera,
  Car,
  CheckCircle2,
  Flower2,
  Heart,
  Mail,
  Mic,
  Monitor,
  Music,
  Sparkles,
  Utensils,
  Volume2,
} from 'lucide-react';
import CornerOrnaments from '../ui/CornerOrnaments';

function getExtraIcon(label) {
  const text = label.toLowerCase();
  if (text.includes('svetomuzika') || text.includes('musiqa')) return Music;
  if (text.includes('monitor')) return Monitor;
  if (text.includes('kalonka') || text.includes('usilitel') || text.includes('apparat'))
    return Volume2;
  if (text.includes('mikrofon')) return Mic;
  if (text.includes('video') || text.includes('foto') || text.includes('albom'))
    return Camera;
  if (text.includes('mers') || text.includes('vito') || text.includes('avtobus') || text.includes('kortej'))
    return Car;
  if (text.includes('gul')) return Flower2;
  if (text.includes('taklifnoma')) return Mail;
  if (text.includes('kelin') || text.includes('kuyov')) return Heart;
  if (text.includes('bonus') || text.includes('ofarmleniya') || text.includes('bezatish'))
    return Sparkles;
  return CheckCircle2;
}

export default function DishList({ items = [], extras = [] }) {
  return (
    <div className="space-y-6">
      {/* Taomlar ro'yxati */}
      <div className="luxury-card rounded-2xl p-5 sm:p-6">
        <CornerOrnaments />
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-8 h-8 rounded-lg bg-[#E8C766]/15 border border-[#E8C766]/35 flex items-center justify-center text-[#E8C766]">
            <Utensils className="w-4 h-4" />
          </span>
          <h3 className="font-serif text-lg sm:text-xl text-[#E8C766]">
            Taomlar va ichimliklar
          </h3>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
          {items.map((item, idx) => (
            <li
              key={`${item}-${idx}`}
              className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#F5EBC8]/90"
            >
              <span
                aria-hidden="true"
                className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-b from-[#F5D77A] to-[#C9A227] shrink-0 shadow-[0_0_6px_rgba(232,199,102,0.7)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Qo'shimcha xizmatlar va bonuslar */}
      {extras.length > 0 && (
        <div className="luxury-card rounded-2xl p-5 sm:p-6">
          <CornerOrnaments />
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-8 h-8 rounded-lg bg-[#E8C766]/15 border border-[#E8C766]/35 flex items-center justify-center text-[#E8C766]">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="font-serif text-lg sm:text-xl text-[#E8C766]">
              Paketga kiritilgan xizmatlar
            </h3>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
            {extras.map((extra, idx) => {
              const Icon = getExtraIcon(extra);
              return (
                <li
                  key={`${extra}-${idx}`}
                  className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#F5EBC8]/90"
                >
                  <Icon
                    className="w-4 h-4 mt-0.5 text-[#E8C766] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{extra}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
