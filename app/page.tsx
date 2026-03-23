"use client";

import Hero from "@/components/Hero";
import Services from "@/components/Service";
import Partner from "@/components/partner";
import Explore  from "@/components/Explore";



export default function HomePage() {
  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our Services
          </h2>
          <Services />
        </div>
      </section>

      {/* Partner Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Partner with Us
          </h2>
          <Partner />
        </div>
      </section>


      {/* { Explore Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Explore Nepal
          </h2>
          <Explore />
        </div>
      </section> 

    </main>
  );
}

