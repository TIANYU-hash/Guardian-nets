import React, { useState } from 'react';
import { Calendar, Users, FileText, ChevronDown, ChevronUp, Plus } from 'lucide-react';

interface MeetingNote {
  id: string;
  date: string;
  project: string;
  participants: string[];
  activities: string[];
  nextSteps?: string[];
  fileUrl?: string; // Optional for file downloads
}

const MeetingNotes = () => {
  const [expandedNote, setExpandedNote] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string>('all');

  // Original meeting notes data
  const meetingNotes: MeetingNote[] = [
    {
      id: '1',
      date: '2024-01-15',
      project: 'EcoTrack Mobile App',
      participants: ['Sarah Chen', 'Marcus Johnson', 'Elena Rodriguez'],
      activities: [
        'Completed user interface mockups for carbon tracking dashboard',
        'Integrated Firebase authentication system',
        'Tested gamification features with beta users',
        'Fixed critical bugs in data synchronization'
      ],
      nextSteps: [
        'Implement social sharing features',
        'Add more carbon calculation categories',
        'Prepare for App Store submission'
      ]
    },
    {
      id: '2',
      date: '2024-01-12',
      project: 'Campus Waste Reduction Initiative',
      participants: ['David Kim', 'Priya Patel', 'Alex Thompson', 'Maria Santos'],
      activities: [
        'Analyzed waste data from past 3 months',
        'Identified top 5 waste reduction opportunities',
        'Met with campus facilities management',
        'Designed new recycling bin placement strategy'
      ],
      nextSteps: [
        'Present findings to student government',
        'Create awareness campaign materials',
        'Schedule installation of new bins'
      ]
    },
    {
      id: '3',
      date: '2024-01-10',
      project: 'Green Energy Marketplace',
      participants: ['Jordan Lee', 'Aisha Okafor', 'Ryan Mitchell'],
      activities: [
        'Researched blockchain integration options',
        'Created smart contract prototypes',
        'Conducted market analysis for peer-to-peer energy trading',
        'Developed initial platform wireframes'
      ],
      nextSteps: [
        'Test smart contracts on testnet',
        'Interview potential early adopters',
        'Refine platform user experience'
      ]
    },
    {
      id: '4',
      date: '2024-01-08',
      project: 'Biodiversity Monitoring System',
      participants: ['Taylor Brown', 'Zoe Wang', 'Carlos Mendez'],
      activities: [
        'Calibrated IoT sensors for field deployment',
        'Trained machine learning model on local wildlife data',
        'Established monitoring locations around campus',
        'Created data visualization dashboard'
      ],
      nextSteps: [
        'Deploy sensors in identified locations',
        'Set up automated data collection',
        'Begin 30-day pilot monitoring period'
      ]
    },
    {
      id: '5',
      date: '2024-11-06',
      project: 'The Climate Note',
      participants: ['John', 'Amin', 'Sungmo', 'Minjae', 'Brandon', 'Ryan', 'Sunwoong', 'Tianyu'],
      activities: [
        'Discussed environmental topics and initiatives',
        'Finalized initiatives into two groups',
        'Developed proactive youth environmental newsletter'
      ],
      nextSteps: [
        'Finalize app code and publish',
        'Launch marketing efforts'
      ]
    },
    {
      id: '6',
      date: '2024-11-06',
      project: 'Scientific Research: PFAs Removal',
      participants: ['Henri', 'Jio', 'Jinny'],
      activities: [
        'Conducted background research on PFAs',
        'Brainstormed removal methods'
      ],
      nextSteps: [
        'Further brainstorm details in next meeting'
      ],
      fileUrl: '/pfas-removal-research.pdf' // Reference the PDF file directly
    }
  ];

  const projects = ['all', 'EcoTrack Mobile App', 'Campus Waste Reduction Initiative', 'Green Energy Marketplace', 'Biodiversity Monitoring System', 'The Climate Note', 'Scientific Research: PFAs Removal'];

  const filteredNotes = selectedProject === 'all' 
    ? meetingNotes 
    : meetingNotes.filter(note => note.project === selectedProject);

  const toggleExpanded = (noteId: string) => {
    setExpandedNote(expandedNote === noteId ? null : noteId);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <section id="meeting-notes" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Project Meeting Notes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Track our daily progress, team contributions, and project milestones. 
            Stay updated on what we've accomplished and what's coming next.
          </p>
        </div>

        {/* Project Filter */}
        <div className="mb-8 flex justify-center">
          <div className="bg-white rounded-2xl p-2 shadow-sm">
            <select 
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="px-4 py-2 bg-transparent border-none focus:outline-none text-gray-700 font-medium"
            >
              {projects.map(project => (
                <option key={project} value={project}>
                  {project === 'all' ? 'All Projects' : project}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Meeting Notes List */}
        <div className="space-y-6">
          {filteredNotes.map((note) => (
            <div 
              key={note.id}
              className="bg-white rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div 
                className="p-6 cursor-pointer"
                onClick={() => toggleExpanded(note.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-2">
                      <div className="flex items-center text-green-600">
                        <Calendar className="w-5 h-5 mr-2" />
                        <span className="font-medium">{formatDate(note.date)}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users className="w-5 h-5 mr-2" />
                        <span>{note.participants.length} participants</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {note.project}
                    </h3>
                    <p className="text-gray-600">
                      {note.activities.length} activities completed
                    </p>
                  </div>
                  <div className="text-gray-400">
                    {expandedNote === note.id ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </div>
                </div>
              </div>

              {expandedNote === note.id && (
                <div className="px-6 pb-6 border-t border-gray-100">
                  <div className="pt-6 space-y-6">
                    {/* Participants */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <Users className="w-5 h-5 mr-2 text-green-600" />
                        Participants
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {note.participants.map((participant, index) => (
                          <span 
                            key={index}
                            className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                          >
                            {participant}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Activities */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <FileText className="w-5 h-5 mr-2 text-green-600" />
                        What We Accomplished
                      </h4>
                      <ul className="space-y-2">
                        {note.activities.map((activity, index) => (
                          <li key={index} className="flex items-start">
                            <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Next Steps */}
                    {note.nextSteps && (
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                          <Plus className="w-5 h-5 mr-2 text-blue-600" />
                          Next Steps
                        </h4>
                        <ul className="space-y-2">
                          {note.nextSteps.map((step, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-gray-700">{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* File Download for PFAs Removal */}
                    {note.fileUrl && (
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                          <FileText className="w-5 h-5 mr-2 text-blue-600" />
                          Download Research File
                        </h4>
                        <a 
                          href={note.fileUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-blue-500 hover:underline"
                        >
                          Download PDF
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add New Note Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-all duration-300 hover:scale-105 shadow-lg flex items-center mx-auto">
            <Plus className="w-5 h-5 mr-2" />
            Add Meeting Notes
          </button>
        </div>
      </div>
    </section>
  );
};

export default MeetingNotes;