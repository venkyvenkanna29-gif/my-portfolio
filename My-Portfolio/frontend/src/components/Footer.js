import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="py-12 relative"
      style={{ backgroundColor: '#1B4332' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left - Name and tagline */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-2">
              Vankudothu Venkanna
            </h3>
            <p className="text-gray-300 text-sm">
              Strategic Retail Sales Executive & AI Enthusiast
            </p>
          </div>

          {/* Center - Copyright */}
          <div className="text-center">
            <p className="text-gray-300 text-sm flex items-center justify-center gap-1">
              © {currentYear} Made with 
              <Heart 
                size={16} 
                className="fill-current"
                style={{ color: '#B7791F' }}
              />
              by Venkanna
            </p>
          </div>

          {/* Right - Back to top */}
          <div className="text-center md:text-right">
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="text-white hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              <ArrowUp size={16} className="mr-2" />
              Back to Top
            </Button>
          </div>
        </div>

        {/* Bottom border */}
        <div className="mt-8 pt-8 border-t border-white/20">
          <div className="text-center">
            <p className="text-gray-400 text-xs">
              Driving operational excellence with emerging AI integration • IIT Roorkee Graduate • 4+ Years at IOCL
            </p>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: '#B7791F' }} />
    </footer>
  );
};

export default Footer;