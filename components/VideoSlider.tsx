'use client';

interface Video {
  id: string;
  title: string;
}

interface VideoSliderProps {
  videos: Video[];
}

export default function VideoSlider({ videos }: VideoSliderProps) {
  return (
    <div className="relative w-full">
      <div 
        className="w-full overflow-x-auto video-scroll-container"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <div className="flex gap-4 px-4 pb-4" style={{ minWidth: 'max-content' }}>
          {videos.map((video, index) => (
            <div 
              key={`${video.id}-${index}`} 
              className="flex-shrink-0 w-64 md:w-80"
            >
              <div className="flex flex-col">
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-video bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden cursor-pointer group"
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-600 rounded-full p-3">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </a>
                <h3 className="mt-3 text-sm md:text-base font-semibold text-gray-900 dark:text-white text-center">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Scroll indicator arrow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none pr-2">
        <svg 
          className="w-6 h-6 text-gray-400 dark:text-gray-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
}
