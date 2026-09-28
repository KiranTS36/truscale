import React from 'react';
import { Card, CardContent } from './ui/card';
import { Linkedin, Twitter, Mail } from 'lucide-react';
import { teamData } from '../data/mock';

export const Team = () => {
  return (
    <section id="team" className="relative py-32 overflow-hidden" style={{backgroundColor: '#FFFFFF'}}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(57, 255, 20, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(57, 255, 20, 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 bg-lime-500/10 border border-lime-500/30 rounded-full backdrop-blur-sm mb-4">
            <span className="text-lime-400 text-sm font-medium">Our Team</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="text-gray-900">Meet The </span>
            <span className="bg-gradient-to-r from-lime-400 to-cyan-400 bg-clip-text text-transparent">Experts</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Talented professionals dedicated to bringing your vision to life
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamData.map((member, index) => (
            <Card
              key={member.id}
              className="bg-gray-900/50 border-gray-800 hover:border-lime-500/50 backdrop-blur-sm transition-all duration-500 group overflow-hidden cursor-pointer"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'fadeInScale 0.6s ease-out forwards',
                opacity: 0
              }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                
                {/* Social Links Overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-10 h-10 bg-cyan-500/90 hover:bg-cyan-400 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                    <Linkedin className="w-5 h-5 text-black" />
                  </button>
                  <button className="w-10 h-10 bg-lime-500/90 hover:bg-lime-400 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                    <Twitter className="w-5 h-5 text-black" />
                  </button>
                  <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                    <Mail className="w-5 h-5 text-black" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-6 space-y-2">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-lime-400 transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-cyan-400 text-sm font-medium">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>

                {/* Bottom Border Animation */}
                <div className="pt-4">
                  <div className="h-1 w-0 bg-gradient-to-r from-lime-400 to-cyan-400 group-hover:w-full transition-all duration-500 rounded-full"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="inline-block p-8 bg-gradient-to-br from-gray-900/80 to-gray-950/80 border border-gray-800 rounded-2xl backdrop-blur-sm hover:border-lime-500/30 transition-all duration-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Want to Join Our Team?
            </h3>
            <p className="text-gray-600 mb-6">
              We're always looking for talented individuals
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-lime-500 to-lime-600 hover:from-lime-600 hover:to-lime-700 text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-lime-500/30">
              View Open Positions
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
};
