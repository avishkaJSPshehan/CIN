import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Clock, Award, Code, Brain, Database, LineChart } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';

const Education = () => {
  const programs = [
    {
      title: 'AI Fundamentals',
      level: 'Beginner',
      duration: '8 weeks',
      students: '500+',
      description: 'Introduction to artificial intelligence concepts, algorithms, and applications.',
      skills: ['Python Programming', 'Machine Learning Basics', 'Data Analysis', 'Neural Networks']
    },
    {
      title: 'Machine Learning Mastery',
      level: 'Intermediate',
      duration: '12 weeks',
      students: '300+',
      description: 'Deep dive into ML algorithms, model selection, and real-world implementation.',
      skills: ['Advanced ML', 'Deep Learning', 'Model Optimization', 'Feature Engineering']
    },
    {
      title: 'AI Research & Innovation',
      level: 'Advanced',
      duration: '16 weeks',
      students: '100+',
      description: 'Research-focused program covering cutting-edge AI topics and methodologies.',
      skills: ['Research Methods', 'Paper Writing', 'Novel Algorithms', 'Ethical AI']
    }
  ];

  const features = [
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry leaders and academic researchers'
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Self-paced learning with live sessions and recorded content'
    },
    {
      icon: Award,
      title: 'Industry Certification',
      description: 'Recognized certificates upon successful completion'
    },
    {
      icon: Code,
      title: 'Hands-on Projects',
      description: 'Build real-world AI applications and portfolio projects'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center mb-6"
            >
              <BookOpen className="w-16 h-16 text-blue-600 dark:text-blue-400" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6"
            >
              AI & ML Education Division
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 dark:text-gray-400 mb-8"
            >
              Comprehensive training programs designed to transform beginners into AI experts 
              and advance professionals to the cutting edge of technology.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button size="lg">
                Explore Programs
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Our Training Programs"
            subtitle="Structured learning paths from beginner to expert level"
            centered
          />
          
          <div className="grid lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="p-8 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      program.level === 'Beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      program.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {program.level}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
                    {program.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {program.description}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {program.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {program.students}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-3">Skills You'll Learn:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Why Choose CIN Education?"
            subtitle="World-class AI education with practical, industry-relevant curriculum"
            centered
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 text-center h-full">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curriculum Highlights */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Curriculum Highlights"
            subtitle="Comprehensive coverage of modern AI and ML technologies"
            centered
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, title: 'Neural Networks', topics: ['Deep Learning', 'CNNs', 'RNNs', 'Transformers'] },
              { icon: Database, title: 'Data Science', topics: ['Data Mining', 'Statistics', 'Visualization', 'Big Data'] },
              { icon: Code, title: 'Programming', topics: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn'] },
              { icon: LineChart, title: 'Applications', topics: ['Computer Vision', 'NLP', 'Robotics', 'AI Ethics'] }
            ].map((area, index) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
                      {area.title}
                    </h3>
                    <ul className="space-y-1">
                      {area.topics.map((topic) => (
                        <li key={topic} className="text-sm text-gray-600 dark:text-gray-400">
                          • {topic}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Your AI Journey Today
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Join thousands of students who have transformed their careers with our comprehensive AI education programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Enroll Now
              </Button>
              <Button variant="outline" size="lg">
                Schedule Consultation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Education;