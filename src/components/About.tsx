import React from 'react';
import { Target, Heart, Zap, Globe } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation",
      description: "Developing cutting-edge solutions to environmental challenges through entrepreneurial thinking."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Sustainability",
      description: "Creating lasting positive impact on our planet through science-backed initiatives."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Action",
      description: "Turning ideas into reality with hands-on projects and real-world applications."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Community",
      description: "Building a network of passionate individuals committed to environmental stewardship."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Guardian Nets
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're a dynamic community of environmental science and entrepreneurship enthusiasts, 
            dedicated to creating innovative solutions that protect our planet while building 
            sustainable businesses for the future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div 
              key={index}
              className="group p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-green-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Guardian Nets bridges the gap between environmental science and entrepreneurship, 
                empowering students to develop innovative, market-ready solutions to pressing 
                environmental challenges.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Through collaborative projects, workshops, and real-world applications, we're 
                building the next generation of environmental entrepreneurs who will lead the 
                transition to a sustainable economy.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Globe className="w-12 h-12 text-white" />
                  </div>
                  <p className="text-green-800 font-semibold text-lg">
                    Protecting Our Planet
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;