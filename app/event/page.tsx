'use client';

export default function Event() {
  const now = new Date();
  
  const upcomingEvents = [
    {
      id: 1,
      title: 'Grand Performance Night',
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      location: 'Grand Theater, Main Hall',
      description: 'An unforgettable evening of dance and artistry featuring contemporary, hip hop, and ballet performances.',
      media: {
        type: 'video',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      },
    },
    {
      id: 2,
      title: 'Dance Workshop Series',
      date: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
      location: 'Dance Studio Downtown',
      description: 'Join us for an intensive workshop series covering multiple dance styles and techniques.',
      media: {
        type: 'image',
        url: 'https://picsum.photos/800/450?random=2',
      },
    },
    {
      id: 3,
      title: 'Summer Dance Festival',
      date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      location: 'City Park Amphitheater',
      description: 'A vibrant outdoor festival celebrating dance with performances, workshops, and community engagement.',
      media: {
        type: 'video',
        url: 'https://www.youtube.com/embed/jNQXAC9IVRw',
      },
    },
    {
      id: 6,
      title: 'New Year Dance Celebration',
      date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      location: 'Cultural Center',
      description: 'Kick off the new year with an exciting dance celebration featuring performances from all our dance styles.',
      media: {
        type: 'video',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      },
    },
    {
      id: 7,
      title: 'Annual Dance Gala',
      date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
      location: 'Grand Ballroom',
      description: 'Our premier annual event showcasing the best performances of the year with special guest artists.',
      media: {
        type: 'image',
        url: 'https://picsum.photos/800/450?random=7',
      },
    },
  ];

  const pastEvents = [
    {
      id: 4,
      title: 'Spring Dance Gala',
      date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      location: 'Community Center',
      description: 'A beautiful showcase of spring-themed performances featuring our talented students and instructors.',
      media: {
        type: 'video',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      },
    },
    {
      id: 5,
      title: 'Winter Showcase',
      date: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000),
      location: 'Main Auditorium',
      description: 'An elegant winter performance featuring classical and modern dance pieces.',
      media: {
        type: 'image',
        url: 'https://picsum.photos/800/450?random=5',
      },
    },
  ];

  const isPastEvent = (eventDate: Date) => {
    return eventDate < now;
  };

  // Sort upcoming events by date (earliest first)
  const upcomingEventsList = [...upcomingEvents]
    .filter(event => !isPastEvent(event.date))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  // Sort past events by date (most recent first)
  const pastEventsList = [...pastEvents]
    .filter(event => isPastEvent(event.date))
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-12">
        Events
      </h1>
      
      {/* Upcoming Events */}
      {upcomingEventsList.length > 0 && (
        <>
          {upcomingEventsList.map((event, index) => {
            return (
              <div
                key={event.id}
                className={`mb-16 ${index !== upcomingEventsList.length - 1 || pastEventsList.length > 0 ? 'border-b border-gray-200 dark:border-gray-700 pb-16' : ''}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                      {event.title}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                      {event.description}
                    </p>
                    <div className="flex flex-col md:flex-col space-y-3 md:space-y-3">
                      <div className="flex flex-row flex-wrap items-center gap-3 md:gap-0 md:flex-col md:space-y-3">
                        <p className="flex items-center text-gray-700 dark:text-gray-300">
                          <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-sm md:text-base">{event.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </p>
                        <p className="flex items-center text-gray-700 dark:text-gray-300">
                          <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm md:text-base">{event.date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                        </p>
                      </div>
                      <p className="flex items-center text-gray-700 dark:text-gray-300">
                        <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-sm md:text-base">{event.location}</span>
                      </p>
                    </div>
                  </div>
                  <div className="w-full max-w-md mx-auto md:mx-0">
                    {event.media.type === 'video' ? (
                      <div className="aspect-video rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800">
                        <iframe
                          src={event.media.url}
                          title={event.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800">
                        <img
                          src={event.media.url}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </>
      )}

      {/* Past Events */}
      {pastEventsList.length > 0 && (
        <>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 mt-12">
            Past Events
          </h2>
          {pastEventsList.map((event, index) => {
            return (
              <div
                key={event.id}
                className={`mb-16 ${index !== pastEventsList.length - 1 ? 'border-b border-gray-200 dark:border-gray-700 pb-16' : ''}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                      {event.title}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                      {event.description}
                    </p>
                    <div className="flex flex-col md:flex-col space-y-3 md:space-y-3">
                      <div className="flex flex-row flex-wrap items-center gap-3 md:gap-0 md:flex-col md:space-y-3">
                        <p className="flex items-center text-gray-700 dark:text-gray-300">
                          <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-sm md:text-base">{event.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </p>
                      </div>
                      <p className="flex items-center text-gray-700 dark:text-gray-300">
                        <svg className="w-4 h-4 md:w-5 md:h-5 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-sm md:text-base">{event.location}</span>
                      </p>
                    </div>
                  </div>
                  <div className="w-full max-w-md mx-auto md:mx-0">
                    {event.media.type === 'video' ? (
                      <div className="aspect-video rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800">
                        <iframe
                          src={event.media.url}
                          title={event.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800">
                        <img
                          src={event.media.url}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}
