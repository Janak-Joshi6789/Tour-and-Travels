import React from 'react';

// --- DATA ---
const destinations = [
  { name: "Dang", count: 0, img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=500&auto=format&fit=crop" },
  { name: "Muktinath", count: 0, img: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=500&auto=format&fit=crop" },
  { name: "Lumbini", count: 0, img: "https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?q=80&w=500&auto=format&fit=crop" },
];

const packages = [
  {
    title: "Pokhara Adventure Week",
    category: "Pokhara Valley",
    desc: "Action-packed adventure in Nepal's lakeside paradise.",
    duration: "7 days",
    price: "850",
    img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=500&auto=format&fit=crop"
  },
  {
    title: "Everest Luxury Lodge Trek",
    category: "Everest Luxury Lodge Trek",
    desc: "Premium comfort meets high-altitude adventure with luxury lodges.",
    duration: "16 days",
    price: "4500",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=500&auto=format&fit=crop"
  },
  {
    title: "Gokyo Lakes and Ri Trek",
    category: "Everest Luxury Lodge Trek",
    desc: "Discover the turquoise glacial lakes and panoramic summit views.",
    duration: "12 Days",
    price: "1650",
    img: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=500&auto=format&fit=crop"
  }
];

export default function HomePageSections() {
  return (
    <div className="bg-white font-sans text-gray-900">

      {/* --- 1. DISCOVER DESTINATIONS SECTION --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 text-center">
        <p className="text-[#147a46] text-xs font-bold tracking-[0.2em] uppercase mb-3">Explore Nepal</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Discover Our Destinations</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-12">
          From the roof of the world to lush jungles, Nepal offers incredible diversity for every traveler.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div key={dest.name} className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer shadow-lg">
              <img src={dest.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={dest.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-left">
                <h3 className="text-white text-2xl font-serif font-bold">{dest.name}</h3>
                <p className="text-gray-300 text-sm">{dest.count} packages available</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 2. TRAVEL PACKAGES SECTION --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-[#147a46] text-xs font-bold tracking-[0.2em] uppercase mb-3">Featured Tours</p>
              <h2 className="text-4xl font-serif font-bold">Popular Packages</h2>
            </div>
            <button className="mt-4 md:mt-0 bg-[#147a46] text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-[#0d5c35] transition-all">
              View All Packages <span>→</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
                <div className="relative h-60 overflow-hidden">
                  <img src={pkg.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={pkg.title} />
                  <span className="absolute top-4 left-4 bg-[#147a46] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    {pkg.category}
                  </span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-3">{pkg.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{pkg.desc}</p>
                  <div className="flex justify-between items-center border-t pt-5">
                    <div className="flex items-center text-gray-400 text-sm">
                      <span className="mr-2">🕒</span> {pkg.duration}
                    </div>
                    <div className="text-[#147a46] font-bold text-xl">Rs.{pkg.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 3. GREEN CTA SECTION --- */}
      <section className="py-20 bg-[#147a46] text-center text-white px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 italic">
            Ready for Your Nepal Adventure?
          </h2>
          <p className="text-lg opacity-90 mb-10 leading-relaxed max-w-2xl mx-auto">
            Let us help you plan the perfect journey. Our travel experts are ready to create a customized itinerary just for you.
          </p>
          <button className="bg-white text-[#147a46] px-8 py-3 rounded-lg font-bold text-sm flex items-center gap-2 mx-auto hover:bg-gray-100 transition-all shadow-xl">
            Plan My Trip <span>→</span>
          </button>
        </div>
      </section>

    </div>
  );
}