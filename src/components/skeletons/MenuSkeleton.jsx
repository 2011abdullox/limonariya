import Skeleton from './Skeleton';

export default function MenuSkeleton() {
  return (
    <div role="status" aria-label="Menyu yuklanmoqda" className="space-y-7">
      <span className="sr-only">Yuklanmoqda...</span>

      {/* 4 ta pill tab */}
      <div className="flex flex-wrap gap-2 sm:gap-3 border-b border-[#E8C766]/20 pb-2">
        {[128, 112, 184, 136].map((width, idx) => (
          <Skeleton
            key={idx}
            className="h-[44px] !rounded-full"
            style={{ width: `${width}px` }}
          />
        ))}
      </div>

      {/* 5 ta mehmonlar soni tugmasi */}
      <div className="luxury-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Skeleton className="h-5 w-48" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Skeleton key={idx} className="h-[44px] w-[106px]" />
            ))}
          </div>
        </div>
      </div>

      {/* Narx bloki */}
      <div className="luxury-card rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2.5 flex-1">
          <Skeleton className="h-6 w-48 !rounded-full" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-9 w-64 max-w-full" />
        </div>
        <Skeleton className="h-[52px] w-full md:w-64 shrink-0" />
      </div>

      {/* 2 ustunli 10 ta qator (nuqta + chiziq) */}
      <div className="luxury-card rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5 mb-5">
          <Skeleton className="w-8 h-8" />
          <Skeleton className="h-6 w-48" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <Skeleton className="w-2.5 h-2.5 !rounded-full shrink-0" />
              <Skeleton
                className="h-4 flex-1"
                style={{ maxWidth: idx % 2 === 0 ? '85%' : '70%' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
