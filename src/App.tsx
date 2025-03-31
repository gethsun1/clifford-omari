import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import Awards from './components/Awards';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-semibold text-blue-600">Eng. Clifford Ondieki</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-gray-700 hover:text-blue-600">About</a>
              <a href="#timeline" className="text-gray-700 hover:text-blue-600">Journey</a>
              <a href="#projects" className="text-gray-700 hover:text-blue-600">Projects</a>
              <a href="#publications" className="text-gray-700 hover:text-blue-600">Publications</a>
              <a href="#blog" className="text-gray-700 hover:text-blue-600">Blog</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Timeline Section */}
        <Timeline />

        {/* Projects Section */}
        <Projects />

        {/* Publications Section */}
        <Publications />

        {/* Gallery Section */}
        <Gallery />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Blog Section */}
        <Blog />

        {/* Awards Section */}
        <Awards />

        {/* Contact Section */}
        <Contact />

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-center md:text-left mb-8 md:mb-0">
                <h3 className="text-xl font-semibold">Eng. Clifford Ondieki</h3>
                <p className="text-gray-400">Medical Engineering Professional</p>
              </div>
              <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-white">
                  <Github className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="mt-8 text-center text-gray-400 text-sm">
              © {new Date().getFullYear()} Eng.Clifford Ondieki All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
