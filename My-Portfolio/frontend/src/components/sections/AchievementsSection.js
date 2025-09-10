import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Trophy, Award, Star, Target, TrendingUp, Users } from 'lucide-react';

const AchievementsSection = ({ data }) => {
  const achievementCategories = [
    {
      title: "Professional Excellence",
      icon: Trophy,
      color: "#1B4332",
      achievements: [
        "Lube Sales Excellence Award for achieving highest Lube Oil to MS and HSD Upliftment Ratio in 2023 - demonstrating superior market penetration and product mix optimization strategies",
        "100% Customer Complaint Redressals Achievement - maintained exceptional customer service benchmark with complete resolution of all customer issues",
        "Strategic Partnership Success - Managing 80+ strategic dealers with collaborative relationships",
        "Operational Compliance Achievement - Achieved 100% quality and safety standard adherence"
      ]
    },
    {
      title: "Academic Recognition",
      icon: Award,
      color: "#B7791F",
      achievements: [
        "Academic Excellence Award - JEE Advanced qualification in first attempt with ₹50,000 cash prize and laptop recognition for exceptional analytical and problem-solving capabilities under competitive pressure",
        "Bachelor of Technology in Mechanical and Industrial Engineering from Indian Institute of Technology Roorkee (July 2020)"
      ]
    },
    {
      title: "Operational Impact",
      icon: Target,
      color: "#6B7280",
      achievements: [
        "Regulatory Expertise - Streamlined government approvals and NOC processes, reducing approval timeframes by 30%",
        "Performance Excellence - Achieved 95% stock availability improvement through predictive demand analysis",
        "Safety Leadership - Implemented comprehensive PPE protocols achieving 40% reduction in workplace incidents",
        "Efficiency Enhancement - Improved operational efficiency by 20% through systematic dealer relationship development"
      ]
    },
    {
      title: "Technology & Innovation",
      icon: Star,
      color: "#059669",
      achievements: [
        "AI Mastermind Certification by Outskill (2025) - Currently developing proficiency in customer service automation and operational efficiency enhancement",
        "Technology Adoption - Proficient in SAP ERP and SDMS for operational excellence",
        "Process Innovation - Reduced inspection cycle time by 25% through SDMS analytics implementation"
      ]
    }
  ];

  const getIcon = (IconComponent, color) => (
    <IconComponent size={24} style={{ color }} />
  );

  return (
    <section 
      id="achievements" 
      className="py-20"
      style={{ backgroundColor: '#F9FAFB' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: '#1B4332' }}>
            Achievements & Recognition
          </h2>
          <div className="w-24 h-1 mx-auto mb-8"
               style={{ backgroundColor: '#B7791F' }} />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A track record of excellence spanning academic achievements, professional recognition, 
            and operational impact across multiple domains of expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {achievementCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3" style={{ color: '#1B4332' }}>
                  {getIcon(category.icon, category.color)}
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.achievements.map((achievement, achievementIndex) => (
                    <div key={achievementIndex} className="flex items-start gap-3">
                      <div 
                        className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                        style={{ backgroundColor: category.color }}
                      />
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {achievement}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievement Statistics */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8" style={{ color: '#1B4332' }}>
            Achievement Highlights
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="mb-3">
                  <TrendingUp size={32} className="mx-auto" style={{ color: '#B7791F' }} />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: '#1B4332' }}>
                  #1
                </div>
                <div className="text-sm text-gray-600">
                  Gujarat Sales Performance
                </div>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="mb-3">
                  <Users size={32} className="mx-auto" style={{ color: '#1B4332' }} />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: '#1B4332' }}>
                  100%
                </div>
                <div className="text-sm text-gray-600">
                  Customer Satisfaction
                </div>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="mb-3">
                  <Target size={32} className="mx-auto" style={{ color: '#6B7280' }} />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: '#1B4332' }}>
                  30%
                </div>
                <div className="text-sm text-gray-600">
                  Approval Time Reduction
                </div>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="mb-3">
                  <Award size={32} className="mx-auto" style={{ color: '#059669' }} />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: '#1B4332' }}>
                  40%
                </div>
                <div className="text-sm text-gray-600">
                  Safety Incident Reduction
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;