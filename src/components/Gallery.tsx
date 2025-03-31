import React from 'react';

const Gallery = () => {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1581093458791-4b41b0be9bb9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      caption: 'Testing prototype in the lab',
    },
    {
      url: 'https://images.unsplash.com/photo-1581093588401-fdd3915c912f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      caption: 'Surgical robot development',
    },
    {
      url: 'https://images.unsplash.com/photo-1581093456591-ee0b41cc6242?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      caption: 'Team collaboration session',
    },
    {
      url: 'https://images.unsplash.com/photo-1581093458485-f71c2e8a8470?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      caption: 'Conference presentation',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Gallery
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            A visual journey through my work in medical engineering.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {images.map((image, index) => (
            <div key={index} className="relative">
              <div className="group aspect-w-3 aspect-h-2">
                <img
                  src={image.url}
                  alt={image.caption}
                  className="object-cover rounded-lg shadow-lg w-full h-64"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-end">
                  <p className="text-white p-4 text-sm">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;