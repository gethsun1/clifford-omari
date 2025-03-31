import React from 'react';
import { Calendar } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: 'The Future of AI in Medical Devices',
      excerpt: 'Exploring how artificial intelligence is revolutionizing medical device development...',
      date: 'March 15, 2024',
      readTime: '5 min read',
    },
    {
      title: 'Breaking Barriers in Prosthetic Design',
      excerpt: 'Insights from developing next-generation prosthetic solutions...',
      date: 'March 1, 2024',
      readTime: '8 min read',
    },
    {
      title: 'Ethics in Medical Engineering',
      excerpt: 'Discussing the ethical considerations in medical technology development...',
      date: 'February 15, 2024',
      readTime: '6 min read',
    },
  ];

  return (
    <section id="blog" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Industry Insights
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Sharing knowledge and experiences from the field of medical engineering.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="h-4 w-4 mr-2" />
                  {post.date} • {post.readTime}
                </div>
                <h3 className="mt-3 text-xl font-semibold text-gray-900">
                  <a href="#" className="hover:text-blue-600">
                    {post.title}
                  </a>
                </h3>
                <p className="mt-3 text-base text-gray-500">
                  {post.excerpt}
                </p>
                <div className="mt-6">
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Read more →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;