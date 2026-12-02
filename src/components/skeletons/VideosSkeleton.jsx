import Skeleton from './Skeleton';

export default function VideosSkeleton() {
  return (
    <div role="status" aria-label="Videolar yuklanmoqda">
      <span className="sr-only">Yuklanmoqda...</span>

      {/* 3 ustunli panjara: 16:9 muqova va sarlavha chizig'i */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="luxury-card rounded-2xl p-3 w-full">
            <Skeleton className="w-full aspect-video" />
            <div className="px-1 pb-1 pt-3">
              <Skeleton className="h-5 w-4/5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
