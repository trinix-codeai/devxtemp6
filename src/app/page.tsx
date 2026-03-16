import HeroSearch from "@/components/home/HeroSearch";
import FeaturedPackages from "@/components/home/FeaturedPackages";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSearch />

      {/* Promise Section */}
      <section className="bg-zinc-900 dark:bg-zinc-950 py-16 border-y border-zinc-800 dark:border-saffron-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-zinc-950 dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-800 dark:border-saffron-900/50">
              <div className="w-16 h-16 mx-auto bg-zinc-800 dark:bg-saffron-900/50 text-saffron-600 dark:text-saffron-400 rounded-full flex items-center justify-center mb-4 text-3xl">🚍</div>
              <h3 className="text-lg font-bold text-white mb-2">Premium AC Buses</h3>
              <p className="text-zinc-200 text-sm">Comfortable journeys with top amenities for long travels.</p>
            </div>
            <div className="p-6 bg-zinc-950 dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-800 dark:border-saffron-900/50">
              <div className="w-16 h-16 mx-auto bg-zinc-800 dark:bg-saffron-900/50 text-saffron-600 dark:text-saffron-400 rounded-full flex items-center justify-center mb-4 text-3xl">🛕</div>
              <h3 className="text-lg font-bold text-white mb-2">VIP Darshan</h3>
              <p className="text-zinc-200 text-sm">Skip the queues with our pre-booked priority darshan slots.</p>
            </div>
            <div className="p-6 bg-zinc-950 dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-800 dark:border-saffron-900/50">
              <div className="w-16 h-16 mx-auto bg-zinc-800 dark:bg-saffron-900/50 text-saffron-600 dark:text-saffron-400 rounded-full flex items-center justify-center mb-4 text-3xl">⭐</div>
              <h3 className="text-lg font-bold text-white mb-2">Expert Guides</h3>
              <p className="text-zinc-200 text-sm">Knowledgeable local guides to enhance your spiritual experience.</p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedPackages />
    </div>
  );
}
