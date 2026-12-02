import { AlertTriangle, RotateCcw } from 'lucide-react';
import Button from './Button';
import CornerOrnaments from './CornerOrnaments';

export default function ErrorState({
  message = "Ma'lumotlarni yuklashda xatolik yuz berdi.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="luxury-card rounded-2xl p-8 sm:p-10 text-center max-w-lg mx-auto"
    >
      <CornerOrnaments />
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-500/10 border border-red-400/35 flex items-center justify-center text-[#E8C766]">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h3 className="font-serif text-xl text-[#F5EBC8] mb-2">
        Xatolik yuz berdi
      </h3>
      <p className="text-sm sm:text-base text-[#F5EBC8]/80 mb-6">{message}</p>
      {onRetry && (
        <Button variant="gold" onClick={onRetry}>
          <RotateCcw className="w-4 h-4" />
          <span>Qayta urinish</span>
        </Button>
      )}
    </div>
  );
}
