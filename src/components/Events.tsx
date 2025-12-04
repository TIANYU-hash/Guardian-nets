import React from 'react';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

const Events = () => {
  const events = [
    {
      title: "Sustainability Startup Pitch Night",
      date: "March 15, 2024",
      time: "6:00 PM - 9:00 PM",
      location: "Innovation Hub, Room 204",
      description: "Join us for an evening of innovative pitches from student entrepreneurs presenting their sustainable business ideas.",
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
      attendees: 85,
      type: "Competition"
    },
    {
      title: "Environmental Data Science Workshop",
      date: "March 22, 2024",
      time: "2:00 PM - 5:00 PM",
      location: "Science Building, Lab 301",
      description: "Hands-on workshop covering data analysis techniques for environmental research and impact measurement.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      attendees: 45,
      type: "Workshop"
    },
    {
      title: "Clean Energy Innovation Summit",
      date: "April 5, 2024",
      time: "9:00 AM - 6:00 PM",
      location: "University Conference Center",
      description: "Full-day summit featuring industry leaders, research presentations, and networking opportunities in clean energy.",
      image: "https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=800",
      attendees: 200,
      type: "Summit"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Competition': return 'bg-red-100 text-red-800';
      case 'Workshop': return 'bg-blue-100 text-blue-800';
      case 'Summit': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="events" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Upcoming Events
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join our community events, workshops, and competitions designed to foster 
            innovation and collaboration in environmental entrepreneurship.
          </p>
        </div>

        <div className="space-y-8">
          {events.map((event, index) => (
            <div 
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="md:flex">
                <div className="md:w-1/3 relative overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-64 md:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(event.type)}`}>
                      {event.type}
                    </span>
                  </div>
                </div>
                
                <div className="md:w-2/3 p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
                    {event.title}
                  </h3>
                  
                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-5 h-5 mr-3 text-green-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-5 h-5 mr-3 text-green-600" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 mr-3 text-green-600" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="w-5 h-5 mr-3 text-green-600" />
                      <span>{event.attendees} attending</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <button className="px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-all duration-300 hover:scale-105">
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 border-2 border-green-600 text-green-600 font-semibold rounded-full hover:bg-green-600 hover:text-white transition-all duration-300 hover:scale-105">
            View All Events
          </button>
        </div>
      </div>
    </section>
  );
};

export default Events;