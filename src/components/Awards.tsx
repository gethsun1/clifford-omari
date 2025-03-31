import React from 'react';
import { Award, Star } from 'lucide-react';

const Awards = () => {
  const awards = [
    {
      title: 'Medical Device Excellence Award',
      organization: 'Healthcare Innovation Summit',
      year: '2023',
      description: 'Recognized for breakthrough achievements in prosthetic design',
    },
    {
      title: 'Innovation Leader of the Year',
      organization: 'MedTech Forum',
      year: '2022',
      description: 'Distinguished leadership in medical technology innovation',
    },
    {
      title: 'Best Research Paper',
      organization: 'International Medical Engineering Conference',
      year: '2021',
      description: 'Advanced neural interface design research',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Awards & Recognition
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Celebrating milestones and achievements in medical engineering excellence.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {awards.map((award, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-center">
                <Award className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {award.title}
              </h3>
              <p className="mt-2 text-blue-600 font-medium">
                {award.organization}
              </p>
              <p className="mt-2 text-sm text-gray-500">{award.year}</p>
              <p className="mt-4 text-gray-600">{award.description}</p>
              <div className="mt-6 flex justify-center">
                <Star className="h-5 w-5 text-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;