import { motion } from 'framer-motion';
import GoldBackground from '../layout/GoldBackground';
import Skeleton from './Skeleton';
import Spinner from './Spinner';

export default function HomeSkeleton() {
  return (
    <motion.div
      key="home-skeleton"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="fixed inset-0 z-50"
    >
      <GoldBackground showSparkles>
        <div
          role="status"
          aria-label="Yuklanmoqda..."
          aria-live="polite"
          className="flex-1 flex flex-col items-center justify-center px-4 py-10 sm:py-14"
        >
          <div className="w-full max-w-md mx-auto flex flex-col items-center">
            {/* Markaziy logotip o'rnidagi skelet */}
            <div className="w-[80vw] max-w-[420px] px-6 py-8 rounded-2xl border border-[#E8C766]/20 bg-[#071F18]/45 flex flex-col items-center">
              <Skeleton className="w-12 h-12 !rounded-full" />
              <Skeleton className="mt-4 h-10 sm:h-12 w-52 sm:w-64" />
              <Skeleton className="mt-3 h-3.5 w-32 sm:w-36" />
            </div>

            {/* "Menyu" tugmasi o'rnidagi pill skelet */}
            <div className="mt-7 sm:mt-8 w-full max-w-[280px]">
              <Skeleton className="w-full h-[54px] !rounded-full" />
            </div>

            {/* Pastda spinner va "Yuklanmoqda..." yozuvi */}
            <div className="mt-7 flex items-center justify-center gap-3 text-[#F5EBC8]/85">
              <Spinner size="md" />
              <span className="text-sm sm:text-base font-medium tracking-wide">
                Yuklanmoqda...
              </span>
            </div>
          </div>
        </div>
      </GoldBackground>
    </motion.div>
  );
}
