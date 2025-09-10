import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Cpu, Users, Target, Zap, CheckCircle, Star } from 'lucide-react';

const SkillsSection = ({ data }) => {
  const getSkillLevel = (level) => {
    if (level >= 95) return { label: 'Expert', color: '#1B4332', stars: 5 };
    if (level >= 85) return { label: 'Advanced', color: '#B7791F', stars: 4 };
    if (level >= 70) return { label: 'Proficient', color: '#6B7280', stars: 3 };
    return { label: 'Intermediate', color: '#9CA3AF', stars: 2 };
  };

  const renderStars = (count, color) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < count ? 'fill-current' : ''}
        style={{ color: i < count ? color : '#E5E7EB' }}
      />
    ));
  };

  return (
    <section 
      id="skills" 
      className="py-20"
      style={{ backgroundColor: '#F9FAFB' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: '#1B4332' }}>
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 mx-auto mb-8"
               style={{ backgroundColor: '#B7791F' }} />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A comprehensive skill set combining technical expertise, operational excellence, 
            and emerging AI capabilities for modern business challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-3" style={{ color: '#1B4332' }}>
                <Cpu size={24} style={{ color: '#B7791F' }} />
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {data.technical.map((skill, index) => {
                  const skillLevel = getSkillLevel(skill.level);
                  return (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-gray-700 mb-1">{skill.name}</div>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            {renderStars(skillLevel.stars, skillLevel.color)}
                          </div>
                          <Badge 
                            className="text-xs"
                            style={{ 
                              backgroundColor: skillLevel.color, 
                              color: 'white' 
                            }}
                          >
                            {skillLevel.label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Professional Skills */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-3" style={{ color: '#1B4332' }}>
                <Users size={24} style={{ color: '#B7791F' }} />
                Professional Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {data.professional.map((skill, index) => {
                  const skillLevel = getSkillLevel(skill.level);
                  return (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-gray-700 mb-1">{skill.name}</div>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            {renderStars(skillLevel.stars, skillLevel.color)}
                          </div>
                          <Badge 
                            className="text-xs"
                            style={{ 
                              backgroundColor: skillLevel.color, 
                              color: 'white' 
                            }}
                          >
                            {skillLevel.label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Core Competencies */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-center mb-8" style={{ color: '#1B4332' }}>
            Core Competencies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="mb-4">
                  <Target size={48} className="mx-auto" style={{ color: '#B7791F' }} />
                </div>
                <h4 className="text-lg font-semibold mb-2" style={{ color: '#1B4332' }}>
                  Sales Excellence
                </h4>
                <p className="text-gray-600 text-sm">
                  Territory management, customer acquisition, and revenue optimization
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="mb-4">
                  <Users size={48} className="mx-auto" style={{ color: '#B7791F' }} />
                </div>
                <h4 className="text-lg font-semibold mb-2" style={{ color: '#1B4332' }}>
                  Relationship Management
                </h4>
                <p className="text-gray-600 text-sm">
                  Strategic partnerships, stakeholder engagement, and customer satisfaction
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="mb-4">
                  <Zap size={48} className="mx-auto" style={{ color: '#B7791F' }} />
                </div>
                <h4 className="text-lg font-semibold mb-2" style={{ color: '#1B4332' }}>
                  Operational Excellence
                </h4>
                <p className="text-gray-600 text-sm">
                  Process optimization, compliance management, and performance improvement
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;