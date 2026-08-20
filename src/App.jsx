import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Terminal from './components/Terminal';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ArchitectureDeepDive from './components/ArchitectureDeepDive';
import AiEngineering from './components/AiEngineering';
import SkillsMatrix from './components/SkillsMatrix';
import DsaDashboard from './components/DsaDashboard';
import EducationAchievements from './components/EducationAchievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const scrollToTerminal = () => {
    const el = document.getElementById('terminal');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className='min-h-screen bg-[#0B0F13] text-gray-100 selection:bg-red-500 selection:text-white'>
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      <main>
        <Hero 
          onOpenResume={() => setIsResumeOpen(true)}
          onScrollToTerminal={scrollToTerminal}
        />
        <Terminal onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Experience />
        <Projects onSelectProject={(p) => setSelectedProject(p)} />
        <ArchitectureDeepDive />
        <AiEngineering />
        <SkillsMatrix />
        <DsaDashboard />
        <EducationAchievements />
        <Contact />
      </main>

      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      <ResumeModal 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}