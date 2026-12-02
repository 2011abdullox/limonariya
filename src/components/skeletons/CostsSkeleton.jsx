import Skeleton from './Skeleton';

export default function CostsSkeleton() {
  return (
    <div role="status" aria-label="Kalkulyator yuklanmoqda" className="space-y-8">
      <span className="sr-only">Yuklanmoqda...</span>

      {/* 3 ta qadam bloki */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* 1-qadam: Paketlar */}
          <div className="luxury-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Skeleton className="w-7 h-7 !rounded-full" />
              <Skeleton className="h-6 w-40" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <Skeleton key={idx} className="h-[64px] w-full" />
              ))}
            </div>
          </div>

          {/* 2-qadam: Mehmonlar soni */}
          <div className="luxury-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Skeleton className="w-7 h-7 !rounded-full" />
              <Skeleton className="h-6 w-52" />
            </div>
            <div className="flex flex-wrap gap-3">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Skeleton key={idx} className="h-[48px] w-[124px]" />
              ))}
            </div>
          </div>
        </div>

        {/* 3-qadam: Jonli hisob */}
        <div className="luxury-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <Skeleton className="w-7 h-7 !rounded-full" />
              <Skeleton className="h-6 w-36" />
            </div>
            <div className="space-y-3.5 border-b border-[#E8C766]/20 pb-5">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/5" />
            </div>
            <div className="pt-5 space-y-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-10 w-52" />
            </div>
          </div>
          <Skeleton className="h-[52px] w-full" />
        </div>
      </div>

      {/* 5 qatorli narxlar jadvali */}
      <div className="luxury-card rounded-2xl p-4 sm:p-6">
        <Skeleton className="h-7 w-72 max-w-full mb-2" />
        <Skeleton className="h-4 w-96 max-w-full mb-5" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Skeleton key={idx} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
