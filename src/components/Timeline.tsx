import React from 'react';
import { GraduationCap, Briefcase, Award } from 'lucide-react';

const Timeline = () => {
  const timelineEvents = [
    {
      year: '2008',
      title: 'B.S. in Biomedical Engineering',
      description: 'Stanford University',
      icon: GraduationCap,
    },
    {
      year: '2010',
      title: 'M.S. in Medical Engineering',
      description: 'MIT',
      icon: GraduationCap,
    },
    {
      year: '2013',
      title: 'Lead Engineer',
      description: 'MedTech Innovations',
      icon: Briefcase,
    },
    {
      year: '2018',
      title: 'Innovation Award',
      description: 'Medical Device Excellence',
      icon: Award,
    },
  ];

  return (
    <section id="timeline" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Professional Journey
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            A timeline of my educational and professional milestones in medical engineering.
          </p>
        </div>

        <div className="mt-16">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute w-1 bg-blue-200 h-full left-1/2 transform -translate-x-1/2"></div>

            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`relative ${index % 2 === 0 ? 'left-timeline' : 'right-timeline'}`}
              >
                <div className="flex items-center w-full my-8 relative">
                  <div className={`w-5/12 ${index % 2 !== 0 && 'order-1'}`}>
                    <div className={`p-4 bg-white rounded shadow ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <p className="text-sm font-semibold text-blue-600">{event.year}</p>
                      <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                  <div className="z-20 flex items-center order-1 w-8 h-8 bg-blue-600 rounded-full shadow-xl">
                    <event.icon className="w-4 h-4 text-white mx-auto" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;