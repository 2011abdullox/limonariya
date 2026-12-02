import Skeleton from './Skeleton';

export default function HallsSkeleton() {
  return (
    <div role="status" aria-label="Zal sig'imi yuklanmoqda" className="space-y-8">
      <span className="sr-only">Yuklanmoqda...</span>

      {/* Zal ma'lumoti kartasi */}
      <div className="luxury-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E8C766]/20 pb-6">
          <div className="flex items-start gap-4 flex-1">
            <Skeleton className="w-12 h-12 shrink-0" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-8 w-52 max-w-full" />
              <Skeleton className="h-4 w-80 max-w-full" />
            </div>
          </div>
          <Skeleton className="h-[74px] w-full md:w-44 shrink-0" />
        </div>

        <div className="space-y-4">
          <Skeleton className="h-4 w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-[48px] w-full" />
            ))}
          </div>
        </div>
      </div>

      {/* 5 ta o'rinlar soni kartasi */}
      <div className="space-y-4">
        <Skeleton className="h-7 w-72 mx-auto" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="luxury-card rounded-2xl p-5 flex flex-col items-center gap-2.5"
            >
              <Skeleton className="w-11 h-11 !rounded-full" />
              <Skeleton className="h-7 w-16" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
