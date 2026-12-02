import { useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import PageHeader from '../components/ui/PageHeader';
import Modal from '../components/ui/Modal';
import VideoCard from '../components/sections/VideoCard';
import VideosSkeleton from '../components/skeletons/VideosSkeleton';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getVideos } from '../services/api';

function extractYoutubeEmbedUrl(url) {
  if (!url) return null;
  if (url.includes('PLACEHOLDER_VIDEO_ID')) return null;

  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '').trim();
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        return `${url}${url.includes('?') ? '&' : '?'}autoplay=1`;
      }
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export default function Videos() {
  const { data: videos, loading, error, retry } = useAsyncData(getVideos);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [playbackError, setPlaybackError] = useState('');
  const videoRef = useRef(null);

  const handleCloseModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setSelectedVideo(null);
    setPlaybackError('');
  };

  useEffect(() => {
    if (!selectedVideo) return;
    setPlaybackError('');

    if (selectedVideo.type === 'mp4' && videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Brauzer autoplay siyosati sabab foydalanuvchi Play tugmasini bosishi mumkin
        });
      }
    }
  }, [selectedVideo]);

  const youtubeEmbedUrl =
    selectedVideo?.type === 'youtube'
      ? extractYoutubeEmbedUrl(selectedVideo.src)
      : null;

  return (
    <PageLayout>
      <PageHeader
        title="Videolar"
        subtitle="Limonaria Restaurant zalidan va tantanali marosimlardan eng sara lavhalar"
      />

      {loading ? (
        <VideosSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : !videos || videos.length === 0 ? (
        <EmptyState
          title="Videolar topilmadi"
          description="Hozircha video lavhalar joylashtirilmagan."
          icon={Film}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <VideoCard
              key={video.id}
              video={video}
              index={index}
              onSelect={(v) => setSelectedVideo(v)}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={Boolean(selectedVideo)}
        onClose={handleCloseModal}
        title={selectedVideo?.title || 'Video'}
      >
        {selectedVideo && (
          <div>
            {selectedVideo.type === 'mp4' ? (
              playbackError ? (
                <ErrorState
                  message={playbackError}
                  onRetry={() => {
                    setPlaybackError('');
                    if (videoRef.current) {
                      videoRef.current.load();
                    }
                  }}
                />
              ) : (
                <div className="rounded-xl overflow-hidden bg-black border border-[#E8C766]/25">
                  <video
                    ref={videoRef}
                    src={selectedVideo.src}
                    poster={selectedVideo.poster}
                    controls
                    playsInline
                    preload="none"
                    onError={() =>
                      setPlaybackError(
                        "Video faylini yuklab bo'lmadi. Iltimos, fayl /public/videos papkasiga yuklanganini tekshiring."
                      )
                    }
                    className="w-full max-h-[70vh] object-contain"
                  />
                </div>
              )
            ) : youtubeEmbedUrl ? (
              <div className="aspect-video rounded-xl overflow-hidden bg-black border border-[#E8C766]/25">
                <iframe
                  src={youtubeEmbedUrl}
                  title={selectedVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <ErrorState
                message="YouTube video havolasi hali haqiqiy video bilan almashtirilmagan (namuna havola)."
              />
            )}
          </div>
        )}
      </Modal>
    </PageLayout>
  );
}
