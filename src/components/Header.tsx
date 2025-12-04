import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false); // Close mobile menu after clicking
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/Guardian Nets Official Logo.png" 
              alt="Guardian Nets Logo" 
              className="w-10 h-10 object-contain"
            />
            <span className={`font-bold text-xl transition-colors duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}>
              Guardian Nets
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['about', 'projects', 'meeting-notes', 'events', 'contact'].map((item) => (
              <Link 
                key={item} 
                to={item === 'projects' ? '/' : '#'} // Use hash for scrolling
                onClick={item === 'projects' ? undefined : () => scrollToSection(item)} // Scroll for others
                className={`capitalize font-medium transition-all duration-300 hover:scale-105 ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-green-600' 
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item === 'meeting-notes' ? 'Meeting Notes' : item}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 transition-colors duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200/20">
            <div className="flex flex-col space-y-3 pt-4">
              {['about', 'projects', 'meeting-notes', 'events', 'contact'].map((item) => (
                <Link 
                  key={item} 
                  to={item === 'projects' ? '/' : '#'} // Use hash for scrolling
                  onClick={item === 'projects' ? () => setIsMobileMenuOpen(false) : () => { scrollToSection(item); setIsMobileMenuOpen(false); }} // Scroll for others
                  className={`capitalize font-medium text-left transition-colors duration-300 ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-green-600' 
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {item === 'meeting-notes' ? 'Meeting Notes' : item}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;