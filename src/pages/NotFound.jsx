import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import GoldBackground from '../components/layout/GoldBackground';
import Button from '../components/ui/Button';
import CornerOrnaments from '../components/ui/CornerOrnaments';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <GoldBackground subtle>
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="luxury-card rounded-2xl p-8 sm:p-10 text-center max-w-md w-full">
          <CornerOrnaments />
          <div className="font-serif text-6xl font-bold gold-text mb-3">404</div>
          <h1 className="font-serif text-2xl text-[#F5EBC8] mb-2">
            Sahifa topilmadi
          </h1>
          <p className="text-sm sm:text-base text-[#F5EBC8]/75 mb-6">
            Siz qidirayotgan sahifa mavjud emas yoki boshqa manzilga ko'chirilgan.
          </p>
          <Button variant="gold" onClick={() => navigate('/')}>
            <Home className="w-4 h-4" />
            <span>Bosh sahifaga qaytish</span>
          </Button>
        </div>
      </main>
    </GoldBackground>
  );
}
