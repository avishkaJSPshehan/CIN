import React from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin, Clock, Briefcase, Heart, Star, Coffee, Gamepad2 } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';

const Careers = () => {
  const openPositions = [
    {
      title: 'Senior AI Research Scientist',
      department: 'Research',
      location: 'Remote / San Francisco',
      type: 'Full-time',
      level: 'Senior',
      description: 'Lead cutting-edge AI research projects and publish findings in top-tier conferences.',
      requirements: ['PhD in AI/ML or related field', '5+ years research experience', 'Strong publication record']
    },
    {
      title: 'Machine Learning Engineer',
      department: 'Solutions',
      location: 'New York / Remote',
      type: 'Full-time',
      level: 'Mid-Senior',
      description: 'Build and deploy ML models for production systems serving millions of users.',
      requirements: ['MS in CS/ML or equivalent', '3+ years ML experience', 'Python, TensorFlow/PyTorch']
    },
    {
      title: 'AI Education Specialist',
      department: 'Education',
      location: 'Remote',
      type: 'Full-time',
      level: 'Mid',
      description: 'Design and deliver AI/ML curriculum for our education programs.',
      requirements: ['Teaching experience', 'AI/ML expertise', 'Excellent communication skills']
    },
    {
      title: 'Data Science Intern',
      department: 'Research',
      location: 'Boston / Remote',
      type: 'Internship',
      level: 'Entry',
      description: 'Work on real-world data science projects while learning from industry experts.',
      requirements: ['Currently pursuing degree', 'Python programming', 'Statistics background']
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, mental health support, and wellness programs'
    },
    {
      icon: Star,
      title: 'Growth & Learning',
      description: 'Conference attendance, online courses, and internal training programs'
    },
    {
      icon: Coffee,
      title: 'Work-Life Balance',
      description: 'Flexible hours, unlimited PTO, and remote work options'
    },
    {
      icon: Gamepad2,
      title: 'Team Culture',
      description: 'Team building events, game rooms, and collaborative work environment'
    }
  ];

  const values = [
    'Innovation-driven mindset',
    'Collaborative team spirit',
    'Commitment to ethical AI',
    'Passion for problem-solving',
    'Continuous learning culture',
    'Global impact focus'
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center mb-6"
            >
              <Users className="w-16 h-16 text-purple-600 dark:text-purple-400" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6"
            >
              Join Our Team
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 dark:text-gray-400 mb-8"
            >
              Be part of a diverse, passionate team working on AI solutions that make a real difference in the world. 
              We're always looking for talented individuals who share our vision.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button size="lg">
                View Open Positions
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-6">
                Why Work at CIN?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                We're not just building technology – we're shaping the future of AI for good. 
                Our team combines world-class expertise with a mission-driven culture that values 
                innovation, collaboration, and making a positive impact.
              </p>
              <div className="space-y-3">
                {values.map((value, index) => (
                  <motion.div
                    key={value}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center"
                  >
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    <span className="text-gray-700 dark:text-gray-300">{value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team collaboration"
                className="rounded-xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent rounded-xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Benefits & Perks"
            subtitle="We invest in our team's success and well-being"
            centered
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 text-center h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {benefit.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Open Positions"
            subtitle="Find your next opportunity to make an impact"
            centered
          />
          
          <div className="space-y-6 max-w-4xl mx-auto">
            {openPositions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-medium">
                          {position.department}
                        </span>
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                          {position.level}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">
                        {position.title}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {position.description}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {position.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {position.type}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-slate-800 dark:text-white mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {position.requirements.map((req) => (
                            <li key={req} className="text-sm text-gray-600 dark:text-gray-400">
                              • {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="md:ml-6">
                      <Button>
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Application Process"
            subtitle="Simple, transparent, and designed to get to know you better"
            centered
          />
          
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { step: '1', title: 'Apply Online', description: 'Submit your application through our portal' },
              { step: '2', title: 'Initial Review', description: 'Our team reviews your background and experience' },
              { step: '3', title: 'Interview Process', description: 'Technical and cultural fit interviews' },
              { step: '4', title: 'Welcome Aboard', description: 'Join the CIN team and start making an impact' }
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
                  {process.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {process.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Don't See a Perfect Fit?
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              We're always interested in connecting with talented individuals who are passionate 
              about AI and making a positive impact. Send us your resume!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Send General Application
              </Button>
              <Button variant="outline" size="lg">
                Join Our Talent Pool
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Careers;