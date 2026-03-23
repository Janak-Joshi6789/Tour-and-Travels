// app/blog/page.tsx
import React from "react";
import Link from "next/link";

const blogs = [
  {
    id: 1,
    category: "TRAVEL",
    date: "1 JANUARY 1970",
    title: "Hiking Nepal",
    description: "every thing is good are you okay",
    image: "/images/travel.png",
  },
  {
    id: 2,
    category: "TREKKING",
    date: "10 MARCH 2026",
    title: "Tracking the Ancient Tea Horse Road Through Yunnan",
    description:
      "High above the mist-draped valleys of southwest China, a centuries-old trade route still winds through pine forests and Tibetan villages — waiting to be rediscovered on foot.",
    image: "/images/trekking.png",
  },
  {
    id: 3,
    category: "MEOW",
    date: "14 MARCH 2026",
    title: "bankai",
    description: "lorem lorem lorem lorem lorem lorem lorem lorem",
    image: "/images/meow.png",
  },
];

const categories = ["ALL", "TRAVEL", "MEOW", "TREKKING"];

const BlogPage = () => {
  return (
    <div className="bg-white font-sans">
      {/* HERO */}
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/images/nature.webp')", filter: "brightness(0.4)" }}
        ></div>
        <div className="relative z-10 px-4">
          <h1 className="text-6xl font-serif mb-2">Blog</h1>
          <p className="text-lg opacity-90">Explore the beauty, culture, and adventure of Nepal.</p>
        </div>
      </section>

      {/* BLOG LIST + SIDEBAR */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT SIDE: Blog List */}
        <main className="lg:col-span-8 space-y-12">
          {/* CATEGORY FILTER */}
          <div className="mb-10">
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4 text-gray-700">Browse By Category</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-5 py-1 border text-xs font-bold transition-colors ${
                    cat === "ALL"
                      ? "bg-green-700 text-white border-green-700"
                      : "text-gray-400 border-gray-200 hover:border-green-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* BLOG POSTS */}
          <div className="space-y-12">
            {blogs.map((blog) => (
              <div key={blog.id} className="flex flex-col md:flex-row gap-8 pb-10 border-b border-gray-100 last:border-0">
                <div className="w-full md:w-1/3">
                  <img src={blog.image} alt={blog.title} className="rounded-xl w-full h-48 object-cover shadow-sm" />
                </div>
                <div className="w-full md:w-2/3">
                  <div className="flex items-center gap-3 text-xs font-bold tracking-widest mb-3">
                    <span className="text-green-600 uppercase">{blog.category}</span>
                    <span className="text-gray-400">{blog.date}</span>
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-green-900 mb-3 hover:text-green-700 cursor-pointer">
                    {blog.title}
                  </h2>
                  <p className="text-gray-500 mb-4 leading-relaxed line-clamp-3">{blog.description}</p>

                  {/* Read More routing */}
                  <Link
                    href={`/blog/${blog.id}`}
                    className="text-green-600 font-bold text-sm inline-flex items-center hover:underline"
                  >
                    Read More <span className="ml-1">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* RIGHT SIDE: Sidebar */}
        <aside className="lg:col-span-4 border-l border-gray-100 pl-8 hidden lg:block">
          <h3 className="text-sm font-bold tracking-widest uppercase mb-6 text-gray-700">Recent Blogs</h3>

          <div className="space-y-6">
            {blogs.slice(0, 3).map((blog) => (
              <div key={blog.id} className="p-4 rounded-xl border border-gray-50 shadow-sm flex items-center gap-4">
                <img src={blog.image} className="w-16 h-16 rounded-lg object-cover" />
                <div>
                  <p className="text-[10px] text-gray-400 font-bold">{blog.date}</p>
                  <h4 className="text-sm font-bold uppercase text-gray-800 line-clamp-1">{blog.title}</h4>
                  <p className="text-xs text-green-600 font-bold lowercase">{blog.category}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-8 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-all">
            See More
          </button>
        </aside>
      </div>
    </div>
  );
};

export default BlogPage;