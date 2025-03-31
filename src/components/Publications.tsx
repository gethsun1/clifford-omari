import React from 'react';
import { BookOpen, FileText } from 'lucide-react';

const Publications = () => {
  const publications = [
    {
      title: 'Advanced Neural Interface Design for Next-Generation Prosthetics',
      journal: 'Journal of Medical Engineering & Physics',
      year: '2022',
      type: 'research',
      link: '#',
    },
    {
      title: 'Patent: Adaptive Control System for Robotic Surgical Assistance',
      organization: 'USPTO',
      year: '2021',
      type: 'patent',
      link: '#',
    },
    {
      title: 'Machine Learning Applications in Medical Device Innovation',
      journal: 'Biomedical Engineering Review',
      year: '2020',
      type: 'research',
      link: '#',
    },
  ];

  return (
    <section id="publications" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Research & Patents
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Contributing to the advancement of medical technology through research and innovation.
          </p>
        </div>

        <div className="mt-16 space-y-6">
          {publications.map((pub, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start">
                {pub.type === 'research' ? (
                  <BookOpen className="h-6 w-6 text-blue-600 mt-1" />
                ) : (
                  <FileText className="h-6 w-6 text-blue-600 mt-1" />
                )}
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    <a href={pub.link} className="hover:text-blue-600">
                      {pub.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {pub.type === 'research' ? pub.journal : pub.organization} • {pub.year}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;