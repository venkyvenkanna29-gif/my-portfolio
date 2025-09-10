import React, { useState, useEffect } from 'react';
import { mockData } from './mock';
import { Toaster } from './ui/toaster';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import AchievementsSection from './sections/AchievementsSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection from './sections/ContactSection';
import Navigation from './Navigation';
import Footer from './Footer';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'experience', 'achievements', 'projects', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        activeSection={activeSection} 
        scrollToSection={scrollToSection}
      />
      
      <main>
        <HeroSection 
          id="hero"
          data={mockData.hero} 
          scrollToSection={scrollToSection}
        />
        <AboutSection 
          id="about" 
          data={mockData.about}
        />
        <SkillsSection 
          id="skills"
          data={mockData.skills}
        />
        <ExperienceSection 
          id="experience"
          data={mockData.experience}
        />
        <AchievementsSection 
          id="achievements"
          data={mockData.achievements}
        />
        <ProjectsSection 
          id="projects"
          data={mockData.projects}
        />
        <ContactSection 
          id="contact"
          data={mockData.contact}
        />
      </main>
      
      <Footer />
      <Toaster />
    </div>
  );
};

export default Portfolio;