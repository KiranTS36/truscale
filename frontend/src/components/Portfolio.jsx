import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { ExternalLink, TrendingUp } from 'lucide-react';
import { portfolioData } from '../data/mock';

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', 'Branding', 'Digital Marketing', 'Outdoor Advertising', 'Product Marketing'];

  const filteredProjects = activeFilter === 'All' 
    ? portfolioData 
    : portfolioData.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 3px 3px, rgba(0, 212, 255, 0.2) 2px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm mb-4">
            <span className="text-cyan-400 text-sm font-medium">Our Work</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="text-white">Success </span>
            <span className="bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent">Stories</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our portfolio of transformative campaigns and results-driven projects
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-lg shadow-cyan-500/30'
                  : 'bg-gray-900/50 text-gray-400 border border-gray-800 hover:border-cyan-500/50 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="bg-gray-900/30 border-gray-800 hover:border-cyan-500/50 backdrop-blur-sm transition-all duration-500 group overflow-hidden cursor-pointer"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'fadeInUp 0.6s ease-out forwards',
                opacity: 0
              }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-lime-500/90 backdrop-blur-sm rounded-full">
                  <span className="text-black text-xs font-semibold">{project.category}</span>
                </div>

                {/* Results Badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 bg-cyan-500/90 backdrop-blur-sm rounded-full flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-black" />
                  <span className="text-black text-xs font-semibold">{project.results}</span>
                </div>

                {/* View Project Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="px-6 py-3 bg-white/95 hover:bg-white text-black font-semibold rounded-lg flex items-center gap-2 transition-all duration-300 hover:scale-105 shadow-xl">
                    View Project
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-6 space-y-3">
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Bottom Border Animation */}
                <div className="pt-2">
                  <div className="h-1 w-0 bg-gradient-to-r from-cyan-400 to-lime-400 group-hover:w-full transition-all duration-500 rounded-full"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-950 border-2 border-gray-800 hover:border-cyan-500/50 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105">
            View All Projects
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};
