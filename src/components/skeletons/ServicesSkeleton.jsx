import Skeleton from './Skeleton';

export default function ServicesSkeleton() {
  return (
    <div role="status" aria-label="Xizmatlar yuklanmoqda" className="space-y-10">
      <span className="sr-only">Yuklanmoqda...</span>

      {/* 4x2 xizmatlar panjarasi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="luxury-card rounded-2xl p-3.5 flex flex-col justify-between max-w-[290px] w-full mx-auto"
          >
            <div>
              <Skeleton className="w-full aspect-[16/10]" />
              <Skeleton className="mt-4 mb-4 h-5 w-3/4 mx-auto" />
            </div>
            <Skeleton className="h-[44px] w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
