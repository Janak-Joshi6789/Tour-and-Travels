import React from "react";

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

interface Props {
  params: {
    id: string;
  };
}

const BlogDetails = async ({ params }: Props) => {
  const { id } = await params;
  console.log('params.id:', id);
  const blogId = Number(id); // Convert string to number
  console.log('blogId:', blogId);
  const blog = blogs.find((b) => b.id === blogId);
  console.log('found blog:', blog);

  if (!blog) return <div className="p-10 text-center">Blog not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <img src={blog.image} alt={blog.title} className="w-full h-80 object-cover rounded-xl mb-6" />
      <div className="mb-4 text-sm text-gray-500">
        {blog.category} • {blog.date}
      </div>
      <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
      <p className="text-gray-700 leading-relaxed">{blog.description}</p>
    </div>
  );
};

export default BlogDetails;