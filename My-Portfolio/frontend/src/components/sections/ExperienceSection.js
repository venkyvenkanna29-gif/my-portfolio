import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { MapPin, Calendar, CheckCircle, Briefcase } from 'lucide-react';

const ExperienceSection = ({ data }) => {
  return (
    <section 
      id="experience" 
      className="py-20"
      style={{ backgroundColor: '#FEFEFE' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: '#1B4332' }}>
            Professional Experience
          </h2>
          <div className="w-24 h-1 mx-auto mb-8"
               style={{ backgroundColor: '#B7791F' }} />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Progressive career growth at Indian Oil Corporation Ltd, driving operational excellence 
            and customer satisfaction across multiple roles and locations.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 transform md:-translate-x-0.5"
               style={{ backgroundColor: '#B7791F' }} />

          <div className="space-y-12">
            {data.map((experience, index) => (
              <div key={experience.id} 
                   className={`relative flex flex-col md:flex-row ${
                     index % 2 === 0 ? 'md:flex-row-reverse' : ''
                   } items-center`}>
                
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full transform md:-translate-x-1/2 z-10"
                     style={{ backgroundColor: '#B7791F' }}>
                  <div className="absolute inset-1 rounded-full bg-white" />
                </div>

                {/* Content */}
                <div className={`w-full md:w-5/12 ml-12 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                }`}>
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase size={20} style={{ color: '#B7791F' }} />
                        <Badge 
                          variant="outline" 
                          className="text-xs"
                          style={{ borderColor: '#B7791F', color: '#B7791F' }}
                        >
                          {experience.duration}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl mb-2" style={{ color: '#1B4332' }}>
                        {experience.title}
                      </CardTitle>
                      <div className="text-lg font-semibold" style={{ color: '#B7791F' }}>
                        {experience.company}
                      </div>
                      <div className="flex items-center gap-1 text-gray-600 text-sm">
                        <MapPin size={14} />
                        {experience.location}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {experience.achievements.map((achievement, achIndex) => (
                          <div key={achIndex} className="flex items-start gap-3">
                            <CheckCircle 
                              size={16} 
                              className="mt-0.5 flex-shrink-0"
                              style={{ color: '#B7791F' }}
                            />
                            <span className="text-gray-700 text-sm leading-relaxed">
                              {achievement}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Spacer for alternate layout */}
                <div className="hidden md:block md:w-5/12" />
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <h3 className="text-2xl font-bold text-center mb-8" style={{ color: '#1B4332' }}>
            Education
          </h3>
          
          <div className="max-w-2xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center"
                       style={{ backgroundColor: '#1B4332' }}>
                    <Briefcase size={24} className="text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl" style={{ color: '#1B4332' }}>
                      Bachelor of Technology
                    </CardTitle>
                    <div className="text-lg font-semibold" style={{ color: '#B7791F' }}>
                      Mechanical and Industrial Engineering
                    </div>
                    <div className="text-gray-600">
                      Indian Institute of Technology Roorkee • July 2020
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <CheckCircle size={16} style={{ color: '#B7791F' }} />
                      <span className="text-gray-700">
                        Academic Excellence Award - JEE Advanced qualification in first attempt with ₹50,000 cash prize and laptop recognition
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;