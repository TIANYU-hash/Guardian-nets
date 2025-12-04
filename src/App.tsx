import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsList from './components/ProjectsList'; // Ensure this component exists
import Events from './components/Events';
import MeetingNotes from './components/MeetingNotes';
import Contact from './components/Contact';
import SingleProjectPage from './components/SingleProjectPage'; // Ensure this component exists

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <About />
        <Routes>
          <Route path="/" element={<ProjectsList />} />
          <Route path="/project/:projectId" element={<SingleProjectPage />} />
        </Routes>
        <MeetingNotes />
        <Events />
        <Contact />
      </div>
    </Router>
  );
}

export default App;