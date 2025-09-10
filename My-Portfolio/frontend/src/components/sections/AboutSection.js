import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { CheckCircle, GraduationCap, Award, TrendingUp } from 'lucide-react';

const AboutSection = ({ data }) => {
  return (
    <section 
      id="about" 
      className="py-20"
      style={{ backgroundColor: '#FEFEFE' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: '#1B4332' }}>
            {data.title}
          </h2>
          <div className="w-24 h-1 mx-auto mb-8"
               style={{ backgroundColor: '#B7791F' }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {data.description}
            </p>
            
            {/* Key Highlights */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-4" style={{ color: '#1B4332' }}>
                Key Achievements
              </h3>
              {data.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle 
                    size={20} 
                    style={{ color: '#B7791F' }}
                  />
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300"
                  style={{ borderColor: '#1B4332' }}>
              <CardContent className="p-0">
                <div className="mb-3">
                  <TrendingUp 
                    size={32} 
                    className="mx-auto"
                    style={{ color: '#B7791F' }}
                  />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: '#1B4332' }}>
                  4+
                </div>
                <div className="text-sm text-gray-600">
                  Years Experience
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300"
                  style={{ borderColor: '#1B4332' }}>
              <CardContent className="p-0">
                <div className="mb-3">
                  <Award 
                    size={32} 
                    className="mx-auto"
                    style={{ color: '#B7791F' }}
                  />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: '#1B4332' }}>
                  100%
                </div>
                <div className="text-sm text-gray-600">
                  Customer Complaint Redressals Achievement
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300"
                  style={{ borderColor: '#1B4332' }}>
              <CardContent className="p-0">
                <div className="mb-3">
                  <GraduationCap 
                    size={32} 
                    className="mx-auto"
                    style={{ color: '#B7791F' }}
                  />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: '#1B4332' }}>
                  IIT
                </div>
                <div className="text-sm text-gray-600">
                  Roorkee Graduate
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300"
                  style={{ borderColor: '#1B4332' }}>
              <CardContent className="p-0">
                <div className="mb-3">
                  <CheckCircle 
                    size={32} 
                    className="mx-auto"
                    style={{ color: '#B7791F' }}
                  />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: '#1B4332' }}>
                  80+
                </div>
                <div className="text-sm text-gray-600">
                  Strategic Dealers
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;