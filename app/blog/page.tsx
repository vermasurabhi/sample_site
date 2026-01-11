import Link from 'next/link';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'The Art of Contemporary Dance',
      date: 'March 15, 2024',
      excerpt: 'Exploring the expressive world of contemporary dance and how it blends emotion with movement.',
      image: '/api/placeholder/600/400',
      slug: 'the-art-of-contemporary-dance',
    },
    {
      id: 2,
      title: 'Hip Hop: More Than Just Moves',
      date: 'March 10, 2024',
      excerpt: 'Understanding the cultural roots and artistic depth of hip hop dance as a form of expression.',
      image: '/api/placeholder/600/400',
      slug: 'hip-hop-more-than-just-moves',
    },
    {
      id: 3,
      title: 'Ballet Fundamentals for Beginners',
      date: 'March 5, 2024',
      excerpt: 'A comprehensive guide to getting started with ballet, from basic positions to advanced techniques.',
      image: '/api/placeholder/600/400',
      slug: 'ballet-fundamentals-for-beginners',
    },
    {
      id: 4,
      title: 'Preparing for Your First Performance',
      date: 'February 28, 2024',
      excerpt: 'Tips and advice for dancers preparing to step onto the stage for the first time.',
      image: '/api/placeholder/600/400',
      slug: 'preparing-for-your-first-performance',
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-12">
        Blog
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden"
          >
            <div className="relative w-full aspect-video bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
              <span className="text-gray-400 dark:text-gray-600 text-xs">Blog Image</span>
            </div>
            <div className="p-4 md:p-5">
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mb-2">{post.date}</p>
              <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3">
                {post.title}
              </h2>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-3 md:mb-4 line-clamp-3">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-red-600 dark:text-red-500 font-semibold hover:underline text-sm md:text-base"
              >
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
