import { Inbox } from 'lucide-react';
import CornerOrnaments from './CornerOrnaments';

export default function EmptyState({
  title = "Ma'lumot topilmadi",
  description = "Hozircha bu bo'limda ma'lumotlar mavjud emas.",
  icon: Icon = Inbox,
}) {
  return (
    <div className="luxury-card rounded-2xl p-8 sm:p-10 text-center max-w-lg mx-auto">
      <CornerOrnaments />
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#E8C766]/10 border border-[#E8C766]/35 flex items-center justify-center text-[#E8C766]">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="font-serif text-xl text-[#F5EBC8] mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-[#F5EBC8]/75">{description}</p>
    </div>
  );
}
