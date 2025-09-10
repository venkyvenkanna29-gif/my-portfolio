import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Mail, Phone, MapPin, Send, Linkedin, ExternalLink } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';

const ContactSection = ({ data }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const subjectOptions = [
    "Job Opportunities",
    "AI Collaboration",
    "Business Partnership",
    "Consultation Services",
    "Speaking Engagement",
    "Mentorship Request",
    "Others"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubjectChange = (value) => {
    setFormData(prev => ({
      ...prev,
      subject: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: data.email,
      href: `mailto:${data.email}`,
      color: '#B7791F'
    },
    {
      icon: Phone,
      label: "Phone",
      value: data.phone,
      href: `tel:${data.phone}`,
      color: '#1B4332'
    },
    {
      icon: MapPin,
      label: "Location",
      value: data.location,
      href: "#",
      color: '#6B7280'
    }
  ];

  return (
    <section 
      id="contact" 
      className="py-20"
      style={{ backgroundColor: '#FEFEFE' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: '#1B4332' }}>
            Get In Touch
          </h2>
          <div className="w-24 h-1 mx-auto mb-8"
               style={{ backgroundColor: '#B7791F' }} />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready to discuss opportunities, collaborations, or just want to connect? 
            I'd love to hear from you. Let's start a conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-6" style={{ color: '#1B4332' }}>
                Let's Connect
              </h3>
              <p className="text-gray-600 mb-8">
                Whether you're looking for a strategic sales professional, exploring AI applications 
                in retail, or interested in operational excellence initiatives, I'm here to help.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6 mb-8">
              {contactMethods.map((method, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center transition-all group-hover:scale-110"
                    style={{ backgroundColor: method.color, color: 'white' }}
                  >
                    <method.icon size={20} />
                  </div>
                  <div>
                    <div className="font-medium" style={{ color: '#1B4332' }}>
                      {method.label}
                    </div>
                    <a 
                      href={method.href}
                      className="text-gray-600 hover:opacity-70 transition-opacity"
                    >
                      {method.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4" style={{ color: '#1B4332' }}>
                Professional Networks
              </h4>
              <div className="flex gap-4">
                <a
                  href={data.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 hover:scale-105 transition-transform"
                    style={{ borderColor: '#1B4332', color: '#1B4332' }}
                  >
                    <Linkedin size={16} />
                    LinkedIn
                    <ExternalLink size={12} />
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" style={{ color: '#1B4332' }}>
                <Send size={24} style={{ color: '#B7791F' }} />
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject" className="text-sm font-medium text-gray-700">
                    Subject *
                  </Label>
                  <Select onValueChange={handleSubjectChange} value={formData.subject}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select a topic to discuss" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjectOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message" className="text-sm font-medium text-gray-700">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="mt-1 resize-none"
                    placeholder="Tell me more about your inquiry or how I can help..."
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 text-white font-medium transition-all duration-300 hover:scale-105 disabled:hover:scale-100"
                  style={{ backgroundColor: isSubmitting ? '#6B7280' : '#1B4332' }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;