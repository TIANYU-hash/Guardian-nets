import React from 'react';
import { ArrowDown, Leaf, Lightbulb, Users } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-emerald-700 to-teal-800"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-white rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-white rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <div className="mb-8 flex justify-center space-x-6">
          <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm animate-bounce">
            <Leaf className="w-8 h-8" />
          </div>
          <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm animate-bounce delay-200">
            <Lightbulb className="w-8 h-8" />
          </div>
          <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm animate-bounce delay-400">
            <Users className="w-8 h-8" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="block">Guardian</span>
          <span className="block bg-gradient-to-r from-green-200 to-emerald-200 bg-clip-text text-transparent">
            Nets
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-green-100 font-light leading-relaxed">
          Where environmental science meets entrepreneurship.
          <br />
          Building sustainable solutions for tomorrow.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={scrollToAbout}
            className="px-8 py-4 bg-white text-green-700 font-semibold rounded-full hover:bg-green-50 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Discover Our Mission
          </button>
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-green-700 transition-all duration-300 hover:scale-105"
          >
            View Projects
          </button>
        </div>

        <button 
          onClick={scrollToAbout}
          className="animate-bounce text-white/80 hover:text-white transition-colors duration-300"
        >
          <ArrowDown className="w-6 h-6 mx-auto" />
        </button>
      </div>
    </section>
  );
};

export default Hero;