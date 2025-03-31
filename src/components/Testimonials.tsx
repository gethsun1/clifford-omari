import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Dr. Smith's innovative approach to prosthetic design has revolutionized how we think about patient care.",
      author: "Dr. Sarah Johnson",
      title: "Chief of Surgery, Metro Hospital",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
    },
    {
      quote: "The surgical robot she developed has significantly improved our precision and patient outcomes.",
      author: "Prof. Michael Chen",
      title: "Director of Medical Innovation, Tech Medical",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
    },
    {
      quote: "Her contributions to medical engineering have made a lasting impact on countless lives.",
      author: "Dr. Emily Rodriguez",
      title: "Research Director, BioTech Institute",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <section className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            What Colleagues Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-300">
            Testimonials from healthcare professionals and industry leaders.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl p-8 relative"
            >
              <Quote className="h-8 w-8 text-blue-400 absolute top-6 left-6 opacity-25" />
              <div className="relative">
                <p className="text-lg text-gray-300 italic mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center">
                  <img
                    className="h-12 w-12 rounded-full object-cover"
                    src={testimonial.image}
                    alt={testimonial.author}
                  />
                  <div className="ml-4">
                    <p className="text-white font-medium">{testimonial.author}</p>
                    <p className="text-gray-400 text-sm">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;