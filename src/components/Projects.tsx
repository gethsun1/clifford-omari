import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Smart Prosthetic Hand',
      description: 'Developed an AI-powered prosthetic hand with advanced tactile feedback.',
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      impact: 'Improved quality of life for 500+ patients',
    },
    {
      title: 'Minimally Invasive Surgical Robot',
      description: 'Led the design of a precision surgical robot for microsurgery.',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      impact: '30% reduction in recovery time',
    },
    {
      title: 'Portable Dialysis Device',
      description: 'Innovated a compact, portable dialysis solution for home use.',
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      impact: 'Increased treatment accessibility by 40%',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Breakthrough Projects
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Innovative medical solutions that have made a real impact in healthcare.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div key={index} className="flex flex-col overflow-hidden rounded-lg shadow-lg">
              <div className="flex-shrink-0">
                <img className="h-48 w-full object-cover" src={project.image} alt={project.title} />
              </div>
              <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                  <p className="mt-3 text-base text-gray-500">{project.description}</p>
                </div>
                <div className="mt-6">
                  <div className="text-sm font-medium text-blue-600">
                    Impact: {project.impact}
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

export default Projects;