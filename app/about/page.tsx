export default function About() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-8">
        About Me
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden shadow-2xl mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-purple-600 dark:from-red-600 dark:to-purple-700 opacity-20" />
            <img
              src="https://picsum.photos/600/800?random=30"
              alt="Alexandra Martinez - Professional Dancer"
              className="w-full h-full object-cover relative z-10"
            />
          </div>
        </div>
        <div className="space-y-6">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Welcome to my dance journey! I am a passionate and dedicated professional dancer with
            over 10 years of experience in various dance styles including contemporary, hip hop,
            and ballet.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            My love for dance began at a young age, and I have dedicated my life to perfecting
            my craft and sharing the beauty of movement with audiences around the world. Through
            years of training and performance, I have developed a unique style that blends
            classical techniques with modern expression.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            I believe dance is a universal language that connects people across cultures and
            backgrounds. Each performance is an opportunity to tell a story, evoke emotions, and
            inspire others to discover their own passion for movement.
          </p>
          <div className="pt-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Achievements</h2>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300">
              <li className="flex items-start">
                <span className="text-red-600 dark:text-red-500 mr-2">•</span>
                Winner of International Dance Competition 2023
              </li>
              <li className="flex items-start">
                <span className="text-red-600 dark:text-red-500 mr-2">•</span>
                Featured performer at Grand Theater for 3 consecutive years
              </li>
              <li className="flex items-start">
                <span className="text-red-600 dark:text-red-500 mr-2">•</span>
                Choreographed over 50 original dance pieces
              </li>
              <li className="flex items-start">
                <span className="text-red-600 dark:text-red-500 mr-2">•</span>
                Trained 200+ students in various dance styles
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
