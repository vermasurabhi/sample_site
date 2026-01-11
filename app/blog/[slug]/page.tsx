import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// This would typically come from a CMS or database
const blogPosts: Record<string, {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}> = {
  'the-art-of-contemporary-dance': {
    id: 1,
    title: 'The Art of Contemporary Dance',
    date: 'March 15, 2024',
    excerpt: 'Exploring the expressive world of contemporary dance and how it blends emotion with movement.',
    content: `
      <p class="mb-4">Contemporary dance is a genre of dance performance that developed during the mid-twentieth century and has since grown to become one of the dominant genres for formally trained dancers throughout the world, with particularly strong popularity in the U.S. and Europe.</p>
      
      <p class="mb-4">Unlike ballet, which is structured and formal, contemporary dance emphasizes freedom of movement and personal expression. Dancers use their bodies to express emotions, tell stories, and explore the boundaries of physical movement.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">The Evolution of Contemporary Dance</h2>
      
      <p class="mb-4">Contemporary dance emerged as a rebellion against the rigid structure of classical ballet. Pioneers like Martha Graham, Merce Cunningham, and Pina Bausch pushed the boundaries of what dance could be, incorporating elements from modern dance, jazz, and even everyday movements.</p>
      
      <p class="mb-4">Today, contemporary dance continues to evolve, incorporating influences from hip hop, street dance, and various cultural traditions. It remains a dynamic and ever-changing art form that reflects the times we live in.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">Key Characteristics</h2>
      
      <ul class="list-disc list-inside mb-4 space-y-2 text-gray-700 dark:text-gray-300">
        <li>Fluid, organic movements</li>
        <li>Emphasis on floor work and gravity</li>
        <li>Use of improvisation</li>
        <li>Focus on emotional expression</li>
        <li>Integration of various dance styles</li>
      </ul>
    `,
    image: '/api/placeholder/800/400',
  },
  'hip-hop-more-than-just-moves': {
    id: 2,
    title: 'Hip Hop: More Than Just Moves',
    date: 'March 10, 2024',
    excerpt: 'Understanding the cultural roots and artistic depth of hip hop dance as a form of expression.',
    content: `
      <p class="mb-4">Hip hop dance is a vibrant form of dance that combines a variety of freestyle movements to create a cultural piece of art. Through its three main styles of popping, locking, and breaking, hip-hop dance has evolved into one of the most popular and influential styles of dance.</p>
      
      <p class="mb-4">Born in the streets of New York City in the 1970s, hip hop dance was more than just entertainment—it was a form of expression for marginalized communities. It provided a voice and a way to tell stories through movement.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">The Four Pillars of Hip Hop</h2>
      
      <p class="mb-4">Hip hop culture is built on four foundational elements: DJing, MCing (rapping), graffiti art, and breaking (dance). Each element contributes to the rich tapestry of hip hop culture, with dance serving as a physical manifestation of the music and message.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">Styles and Techniques</h2>
      
      <p class="mb-4">Hip hop dance encompasses various styles including breaking, popping, locking, and krumping. Each style has its own unique characteristics and techniques, but all share a common emphasis on rhythm, musicality, and personal style.</p>
    `,
    image: '/api/placeholder/800/400',
  },
  'ballet-fundamentals-for-beginners': {
    id: 3,
    title: 'Ballet Fundamentals for Beginners',
    date: 'March 5, 2024',
    excerpt: 'A comprehensive guide to getting started with ballet, from basic positions to advanced techniques.',
    content: `
      <p class="mb-4">Ballet is a classical dance form that originated in the Italian Renaissance courts of the 15th century and later developed into a concert dance form in France and Russia. It has since become a highly technical form of dance with its own vocabulary based on French terminology.</p>
      
      <p class="mb-4">For beginners, ballet provides an excellent foundation for all other forms of dance. It teaches discipline, grace, strength, and flexibility while developing musicality and artistic expression.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">The Five Basic Positions</h2>
      
      <p class="mb-4">Every ballet dancer begins by learning the five basic positions of the feet. These positions form the foundation for all ballet movements and are essential for proper technique and alignment.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">Getting Started</h2>
      
      <p class="mb-4">Starting ballet requires patience and dedication. It's important to find a qualified instructor who can guide you through proper technique and help prevent injuries. Regular practice and stretching are essential for progress.</p>
    `,
    image: '/api/placeholder/800/400',
  },
  'preparing-for-your-first-performance': {
    id: 4,
    title: 'Preparing for Your First Performance',
    date: 'February 28, 2024',
    excerpt: 'Tips and advice for dancers preparing to step onto the stage for the first time.',
    content: `
      <p class="mb-4">Your first performance is a milestone in any dancer's journey. It's a moment filled with excitement, nerves, and anticipation. Proper preparation is key to making your debut a success.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">Mental Preparation</h2>
      
      <p class="mb-4">Mental preparation is just as important as physical practice. Visualization techniques, breathing exercises, and positive self-talk can help calm nerves and boost confidence before taking the stage.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">Physical Preparation</h2>
      
      <p class="mb-4">In the weeks leading up to your performance, maintain a consistent practice schedule. Focus on perfecting your choreography, building stamina, and taking care of your body through proper nutrition and rest.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">On Performance Day</h2>
      
      <p class="mb-4">Arrive early, warm up properly, and trust in your preparation. Remember that mistakes are part of the learning process, and the audience is there to support you. Enjoy the moment and let your passion for dance shine through.</p>
    `,
    image: '/api/placeholder/800/400',
  },
};

export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug: slug,
  }));
}

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Post Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">The blog post you're looking for doesn't exist.</p>
        <Link href="/blog" className="text-red-600 dark:text-red-500 font-semibold hover:underline">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <Link
        href="/blog"
        className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Blog
      </Link>

      <article className="max-w-4xl mx-auto">
        <header className="mb-8">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{post.date}</p>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
            {post.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">{post.excerpt}</p>
        </header>

        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800 mb-8 flex items-center justify-center">
          <span className="text-gray-400 dark:text-gray-600 text-sm">Blog Image</span>
        </div>

        <div
          className="prose prose-lg dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </div>
  );
}
