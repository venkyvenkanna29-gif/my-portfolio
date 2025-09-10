import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ExternalLink, Code, Brain, BarChart3, Settings, Mail } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';

const ProjectsSection = ({ data }) => {
  const { toast } = useToast();

  const getProjectIcon = (category) => {
    switch (category) {
      case 'AI Learning':
        return <Brain size={24} />;
      case 'Business Intelligence':
        return <BarChart3 size={24} />;
      case 'Process Improvement':
        return <Settings size={24} />;
      default:
        return <Code size={24} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Development':
        return { bg: '#B7791F', text: 'white' };
      case 'Planning':
        return { bg: '#1B4332', text: 'white' };
      case 'Research':
        return { bg: '#6B7280', text: 'white' };
      default:
        return { bg: '#E5E7EB', text: '#374151' };
    }
  };

  const handleProjectClick = (project) => {
    if (project.status === 'In Development') {
      toast({
        title: "Project In Development",
        description: `${project.title} is currently being developed. Contact me for more details about the progress and timeline.`,
      });
    } else {
      toast({
        title: "Project Information",
        description: `${project.title} is in ${project.status.toLowerCase()} phase. I'd be happy to discuss this project in detail.`,
      });
    }
  };

  const handleCollaborationClick = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      toast({
        title: "Let's Connect!",
        description: "I've scrolled you to the contact section. Looking forward to hearing from you!",
      });
    }
  };

  return (
    <section 
      id="projects" 
      className="py-20"
      style={{ backgroundColor: '#F9FAFB' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: '#1B4332' }}>
            Projects & Initiatives
          </h2>
          <div className="w-24 h-1 mx-auto mb-8"
               style={{ backgroundColor: '#B7791F' }} />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Exploring innovative solutions that bridge operational excellence with emerging AI technologies 
            for enhanced business efficiency and customer experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((project) => {
            const statusColors = getStatusColor(project.status);
            
            return (
              <Card key={project.id} 
                    className="group hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden">
                
                {/* Project Header */}
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: '#1B4332', color: 'white' }}
                    >
                      {getProjectIcon(project.category)}
                    </div>
                    <Badge 
                      className="text-xs font-medium"
                      style={{ 
                        backgroundColor: statusColors.bg, 
                        color: statusColors.text 
                      }}
                    >
                      {project.status}
                    </Badge>
                  </div>
                  
                  <CardTitle className="text-xl group-hover:text-opacity-80 transition-all"
                            style={{ color: '#1B4332' }}>
                    {project.title}
                  </CardTitle>
                </CardHeader>

                {/* Project Content */}
                <CardContent className="pb-4">
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <Badge 
                        key={index}
                        variant="outline"
                        className="text-xs"
                        style={{ borderColor: '#B7791F', color: '#B7791F' }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Category */}
                  <div className="text-xs text-gray-500 uppercase tracking-wide">
                    {project.category}
                  </div>
                </CardContent>

                {/* Project Footer */}
                <CardFooter className="pt-0">
                  <Button 
                    variant="outline"
                    className="w-full group-hover:shadow-md transition-all"
                    style={{ borderColor: '#1B4332', color: '#1B4332' }}
                    onClick={() => handleProjectClick(project)}
                  >
                    <ExternalLink size={16} className="mr-2" />
                    {project.status === 'In Development' ? 'View Progress' : 'Learn More'}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto p-8" style={{ borderColor: '#1B4332' }}>
            <CardContent className="p-0">
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#1B4332' }}>
                Interested in Collaboration?
              </h3>
              <p className="text-gray-600 mb-6">
                I'm always excited to explore new projects that combine operational expertise 
                with innovative AI solutions. Let's discuss how we can create value together.
              </p>
              <Button 
                className="px-8 py-3 text-white font-medium transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#B7791F' }}
                onClick={handleCollaborationClick}
              >
                Start a Conversation
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;