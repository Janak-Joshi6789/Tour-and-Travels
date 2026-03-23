"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative background bg-gray-900 h-screen pt-16">
      
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-start">
        
        {/* Text Content */}
        <div className="md:w-1/2 space-y-6">
          
          <h1 className="text-6xl md:text-7xl font-bold text-white">
            Explore the Beauty of Nepal
          </h1>

          <p className="text-lg md:text-xl leading-relaxed font-medium max-w-2xl text-green-300">
            Join Siddha Cave Travels & Tours for unforgettable adventures and
            unique travel experiences.
          </p>

          <Link
            href="/packages"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Explore Packages
          </Link>

        </div>

      </div>

    </section>
  );
}