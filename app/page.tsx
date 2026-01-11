'use client';

import CountdownTimer from '@/components/CountdownTimer';
import VideoSlider from '@/components/VideoSlider';

export default function Home() {
  // Set event date (example: 30 days from now)
  const eventDate = new Date();
  eventDate.setDate(eventDate.getDate() + 30);
  eventDate.setHours(18, 0, 0, 0);

  const danceStyles = [
    {
      id: 1,
      title: 'Contemporary',
      description: 'Expressive and fluid movements that blend modern dance techniques',
      image: 'https://picsum.photos/400/500?random=10',
    },
    {
      id: 2,
      title: 'Hip Hop',
      description: 'Energetic street dance style with urban flair and rhythm',
      image: 'https://picsum.photos/400/500?random=11',
    },
    {
      id: 3,
      title: 'Ballet',
      description: 'Classical dance form with grace, precision, and elegance',
      image: 'https://picsum.photos/400/500?random=12',
    },
  ];

  const knownWorkVideos = [
    { id: 'dQw4w9WgXcQ', title: 'Performance at Grand Theater' },
    { id: 'jNQXAC9IVRw', title: 'Contemporary Dance Showcase' },
    { id: '9bZkp7q19f0', title: 'Hip Hop Battle Championship' },
    { id: 'kJQP7kiw5Fk', title: 'Ballet Recital 2024' },
    { id: 'fJ9rUzIMcZQ', title: 'Modern Dance Fusion' },
    { id: 'LXb3EKWsOfQ', title: 'Street Dance Competition' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
              ALEXANDRA
              <br />
              <span className="text-red-600 dark:text-red-500">MARTINEZ</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 font-bold mb-4">
              Professional Dancer & Choreographer
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Bringing stories to life through the art of movement
            </p>
          </div>
          <div className="flex-1 w-full md:w-auto">
            <div className="relative w-full max-w-md mx-auto aspect-[3/4] rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800">
              <img
                src="https://picsum.photos/400/600?random=20"
                alt="Alexandra Martinez - Professional Dancer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dance Styles Section */}
      <section className="bg-gray-50 dark:bg-gray-800 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12 md:mb-16">
            Dance Styles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {danceStyles.map((style, index) => (
              <div
                key={style.id}
                className={`flex flex-col items-center ${
                  index === 1 ? 'md:mt-12' : 'md:mt-0'
                }`}
              >
                <div className="relative w-full max-w-sm aspect-[3/4] rounded-lg overflow-hidden mb-6 bg-gray-200 dark:bg-gray-800">
                  <img
                    src={style.image}
                    alt={style.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {style.title}
                </h3>
                <p className="text-center text-gray-600 dark:text-gray-400 max-w-xs">
                  {style.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Event Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12 md:mb-16">
          Upcoming Event
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Grand Performance Night
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
              Join us for an unforgettable evening of dance and artistry. Experience a mesmerizing
              showcase featuring contemporary, hip hop, and ballet performances.
            </p>
            <div className="flex flex-col md:flex-col space-y-3 md:space-y-3">
              <div className="flex flex-row flex-wrap items-center gap-3 md:gap-0 md:flex-col md:space-y-3">
                <p className="flex items-center text-gray-700 dark:text-gray-300">
                  <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm md:text-base">{eventDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </p>
                <p className="flex items-center text-gray-700 dark:text-gray-300">
                  <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm md:text-base">{eventDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </p>
              </div>
              <p className="flex items-center text-gray-700 dark:text-gray-300">
                <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm md:text-base">Grand Theater, Main Hall</span>
              </p>
            </div>
          </div>
          <div>
            <CountdownTimer eventDate={eventDate} />
          </div>
        </div>
      </section>

      {/* YouTube Video Section - Full Screen */}
      <section className="w-full py-8 md:py-12">
        <div className="w-full aspect-video bg-gray-900 dark:bg-black">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Featured Performance"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </section>

      {/* Known Work Section */}
      <section className="bg-gray-50 dark:bg-gray-800 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12 md:mb-16">
            Known Work
          </h2>
          <VideoSlider videos={knownWorkVideos} />
        </div>
      </section>
    </div>
  );
}
