"use client"; 

import React, { useState } from 'react';
import Image from 'next/image';

// 1. DATA: This is where you can add or edit your travel packages
const allPackages = [
  {
    id: 1,
    category: "Pokhara Valley",
    title: "Pokhara Adventure Week",
    description: "Action-packed adventure in Nepal's lakeside paradise.",
    duration: "7 days",
    price: "850",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop", 
  },
  {
    id: 2,
    category: "Everest Luxury Lodge Trek",
    title: "Everest Luxury Lodge Trek",
    description: "Premium comfort meets high-altitude adventure with luxury lodges.",
    duration: "16 days",
    price: "4500",
    image: "https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "Everest Luxury Lodge Trek",
    title: "Gokyo Lakes and Ri Trek",
    description: "Discover the turquoise glacial lakes and panoramic summit views.",
    duration: "12 Days",
    price: "1650",
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    category: "Chitwan National Park",
    title: "Beauty of Chitwan",
    description: "Encounter Nepal's incredible wildlife in their natural habitat.",
    duration: "4 Days",
    price: "550",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop",
  }
];

const categories = ["All Destinations", "Dang", "Muktinath", "Lumbini", "Chitwan National Park", "Pokhara Valley", "Everest Luxury Lodge Trek"];

export default function PackagesPage() {
  const [activeTab, setActiveTab] = useState("All Destinations");

  // Logic to filter packages based on the clicked button
  const filteredPackages = activeTab === "All Destinations" 
    ? allPackages 
    : allPackages.filter(pkg => pkg.category === activeTab);

  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[60vh] w-full background-class flex flex-col items-center justify-center text-center text-white px-4">
        {/* Background Image with Dark Overlay */}
        {/* <Image 
          src="/images/himal.png"
          alt="Himal"
          fill
          className="-z-10 object-cover"
          style={{ filter: "brightness(0.6)" }}
        /> */}
        
        <h1 className="text-5xl md:text-6xl font-serif font-medium mb-6">Travel Packages</h1>
        <p className="max-w-2xl text-lg md:text-xl opacity-90 leading-relaxed">
          Explore our carefully curated collection of Nepal adventures, from iconic treks to cultural immersions.
        </p>
      </section>

      {/* --- FILTER BUTTONS --- */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeTab === cat 
                  ? "bg-[#147a46] text-white border-[#147a46] shadow-md" 
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#147a46] hover:text-[#147a46]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* --- PACKAGES GRID --- */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredPackages.map((pkg) => (
            <div key={pkg.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
              
              {/* Image & Badge */}
              <div className="relative h-64 w-full overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-[#147a46] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  {pkg.category}
                </div>
              </div>

              {/* Text Content */}
              <div className="p-8">
                <h3 className="text-2xl font-serif text-gray-800 mb-3 group-hover:text-[#147a46] transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  {pkg.description}
                </p>

                {/* Footer: Duration & Price */}
                <div className="flex justify-between items-center border-t border-gray-100 pt-5">
                  <div className="flex items-center text-gray-500 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {pkg.duration}
                  </div>
                  <div className="text-[#147a46] font-bold text-xl">
                    Rs.{pkg.price}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State if no packages found */}
        {filteredPackages.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            No packages found for this category.
          </div>
        )}
      </section>

    </div>
  );
}