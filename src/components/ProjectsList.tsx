import React from 'react';
import { ExternalLink, Github, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProjectsList = () => {
  console.log('Rendering ProjectsList');
  const projects = [
    {
      id: "ecotrack-mobile-app",
      title: "EcoTrack Mobile App",
      description: "A comprehensive carbon footprint tracking application...",
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Mobile Development", "Sustainability", "React Native"],
      status: "Live",
      year: "2024",
      sourceLink: "https://github.com/example/ecotrack"
    },
    {
      id: "campus-waste-reduction-initiative",
      title: "Campus Waste Reduction Initiative",
      description: "Data-driven project that reduced campus waste by 40%...",
      image: "https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Data Analysis", "Waste Management", "Community Engagement"],
      status: "Completed",
      year: "2024",
      sourceLink: "https://github.com/example/campus-waste"
    },
  ];

  // Define the getStatusColor function to return the appropriate color based on project status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-green-100 text-green-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      case 'In Development': return 'bg-yellow-100 text-yellow-800';
      case 'Research Phase': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Projects</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Innovative solutions at the intersection of environmental science and entrepreneurship, creating real impact for our planet and communities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>{project.status}</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-black/20 backdrop-blur-sm text-white rounded-full text-sm font-medium flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {project.year}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">{project.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">{tag}</span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <Link to={`/project/${project.id}`} className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium transition-colors duration-300">
                    <ExternalLink className="w-4 h-4" />
                    <span>View Project</span>
                  </Link>
                  <Link to={project.sourceLink} className="flex items-center space-x-2 text-gray-600 hover:text-gray-700 font-medium transition-colors duration-300">
                    <Github className="w-4 h-4" />
                    <span>Source</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/projects" className="px-8 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-all duration-300 hover:scale-105 shadow-lg">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsList;