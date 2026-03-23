

const AboutUs = () => {
  return (
    <main className="font-sans text-gray-800">
      {/* 1. HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
        {/* Background Image Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ backgroundImage: "url('../images/mountain.webp')", filter: 'brightness(0.4)' }}
        ></div>
        <div className="relative z-10 px-4">
          <h1 className="text-5xl md:text-6xl font-serif mb-4">About Us</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Discover the story behind Siddha Cave Travel and Tours — your trusted partner for authentic Himalayan adventures.
          </p>
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-green-700 font-bold uppercase tracking-widest text-sm">Our Story</span>
          <h2 className="text-4xl font-serif mt-2 mb-6">Born in the Heart of Nepal</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Founded in 2010 in Lalitpur, Nepal, Siddha Cave Travel and Tours was born from a deep love for the Himalayas and a desire to share its wonders with the world. What started as a small family venture has grown into a trusted name in Nepal tourism.
            </p>
            <p>
              Our founders, seasoned trekkers and cultural enthusiasts, recognized that the best travel experiences come from authentic local knowledge. They built our company on the principle that every journey should be more than a trip—it should be a transformation.
            </p>
            <p>
              Today, we continue that tradition, crafting personalized adventures that connect travelers with Nepal's breathtaking landscapes, rich traditions, and warm-hearted people.
            </p>
          </div>
        </div>
        <div className="relative">
          <img 
            src="/images/boat.jpg" 
            alt="Phewa Lake Boats" 
            className="rounded-xl shadow-lg w-full h-auto"
          />
          <div className="absolute -bottom-6 -left-6 bg-green-800 text-white p-6 rounded-lg shadow-xl">
            <p className="text-4xl font-bold">3+</p>
            <p className="text-sm">Years of Excellence</p>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION SECTION */}
      <section className="bg-gray-50 py-20 px-6 text-center">
        <span className="text-green-700 font-bold uppercase tracking-widest text-sm">What Drives Us</span>
        <h2 className="text-4xl font-serif mt-2 mb-12">Our Mission & Values</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 text-left">
            <h3 className="text-xl font-serif mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To design and deliver affordable, eco-friendly travel experiences that support community livelihoods, promote fair trade tourism, and preserve Nepal's natural and cultural heritage.
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 text-left">
            <h3 className="text-xl font-serif mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To craft unforgettable journeys that promote wellness and deliver enriching travel experiences for every guest.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <span className="text-green-700 font-bold uppercase tracking-widest text-sm">Our Core Values</span>
        <h2 className="text-4xl font-serif mt-2 mb-16">What We Stand For</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Responsible Stewardship", desc: "Sustainable tourism that protects the environment." },
            { title: "Ethical & Fair Value Chain", desc: "Fair, transparent partnerships with local guides and providers." },
            { title: "Safety & Dignity First", desc: "Safety and respect for all guests, staff, and partners." },
            { title: "Guest Centric Excellence", desc: "Focuses on creating personalized, memorable experiences." }
          ].map((value, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6 text-green-700">
                {/* Icon Placeholder */}
                <div className="w-6 h-6 border-2 border-current rounded-full" />
              </div>
              <h4 className="font-bold mb-2">{value.title}</h4>
              <p className="text-sm text-gray-500">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CALL TO ACTION SECTION */}
      <section className="bg-green-700 py-20 px-6 text-center text-white">
        <h2 className="text-4xl font-serif mb-4">Ready to Start Your Journey?</h2>
        <p className="mb-8 max-w-xl mx-auto opacity-90">
          Let our team of experts craft the perfect Nepal adventure for you. Reach out today and take the first step toward an unforgettable experience.
        </p>
        <button className="bg-white text-green-800 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-flex items-center">
          Contact Us <span className="ml-2">→</span>
        </button>
      </section>
    </main>
  );
};

export default AboutUs;