import React from 'react';
import { Button } from '../ui/button';
import { ChevronDown, Mail, MapPin } from 'lucide-react';

const HeroSection = ({ data, scrollToSection }) => {
  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: '#FEFEFE' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1B4332 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
                style={{ color: '#1B4332' }}>
              {data.name}
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-4"
                style={{ color: '#B7791F' }}>
              {data.tagline}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {data.subtitle}
            </p>
          </div>

          {/* Quick Info */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center">
            <div className="flex items-center gap-2 text-gray-600 justify-center">
              <Mail size={16} />
              <span className="text-sm">venkyvenkanna29@gmail.com</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 justify-center">
              <MapPin size={16} />
              <span className="text-sm">Surat, Gujarat</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: '#1B4332' }}
            >
              Get In Touch
            </Button>
            <Button 
              variant="outline"
              onClick={() => scrollToSection('about')}
              className="px-8 py-3 font-medium transition-all duration-300 hover:scale-105"
              style={{ 
                borderColor: '#B7791F', 
                color: '#B7791F'
              }}
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown 
          size={32} 
          style={{ color: '#1B4332' }}
          className="cursor-pointer hover:opacity-70 transition-opacity"
          onClick={() => scrollToSection('about')}
        />
      </div>
    </section>
  );
};

export default HeroSection;