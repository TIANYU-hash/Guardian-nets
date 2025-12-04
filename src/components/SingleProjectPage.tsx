import React from 'react';
import { useParams, Link } from 'react-router-dom';

// Sample project data
const projects = [
  {
    id: "ecotrack-mobile-app",
    title: "EcoTrack Mobile App",
    description: "A comprehensive carbon footprint tracking application...",
    status: "In Progress",
    image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "campus-waste-reduction-initiative",
    title: "Campus Waste Reduction Initiative",
    description: "Data-driven project that reduced campus waste by 40%...",
    status: "Completed",
    image: "https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  // Add other projects here...
];

const SingleProjectPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>(); // Correctly using useParams to get projectId
  const project = projects.find((p) => p.id === projectId);

  console.log('Project ID:', projectId); // Log projectId for debugging
  console.log('Project:', project); // Log the found project for debugging

  return (
    <div className="max-w-4xl mx-auto p-6">
      {project ? (
        <>
          <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
          <img src={project.image} alt={project.title} className="w-full h-64 object-cover mb-4" />
          <p className="mb-2">{project.description}</p>
          <p className="text-gray-600">Status: {project.status}</p>
          <Link to="/" className="text-blue-600 hover:text-blue-800 mt-4 inline-block">
            Back to Projects
          </Link>
        </>
      ) : (
        <div>
          <p>No project found.</p>
          <Link to="/" className="text-blue-600 hover:text-blue-800 mt-4 inline-block">
            Back to Projects
          </Link>
        </div>
      )}
    </div>
  );
};

export default SingleProjectPage;