import React from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Users, TrendingUp, Microscope, Globe, Heart, Zap } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';

const Research = () => {
  const activeProjects = [
    {
      title: 'AI for Climate Change',
      category: 'Sustainability',
      description: 'Developing ML models to predict climate patterns and optimize renewable energy distribution.',
      status: 'In Progress',
      team: 8,
      publications: 3
    },
    {
      title: 'Healthcare Diagnostics AI',
      category: 'Healthcare',
      description: 'Computer vision systems for early disease detection and medical imaging analysis.',
      status: 'Phase 2',
      team: 12,
      publications: 5
    },
    {
      title: 'Educational AI Assistants',
      category: 'Education',
      description: 'Personalized learning platforms powered by natural language processing.',
      status: 'Beta Testing',
      team: 6,
      publications: 2
    }
  ];

  const researchAreas = [
    {
      icon: Heart,
      title: 'Healthcare AI',
      description: 'Medical imaging, drug discovery, and personalized treatment recommendations'
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description: 'Climate modeling, resource optimization, and environmental monitoring'
    },
    {
      icon: Zap,
      title: 'Smart Systems',
      description: 'IoT integration, autonomous systems, and intelligent automation'
    },
    {
      icon: Users,
      title: 'Social Impact',
      description: 'Accessibility tools, educational technology, and community solutions'
    }
  ];

  const publications = [
    {
      title: 'Deep Learning Approaches for Climate Prediction',
      journal: 'Nature Machine Intelligence',
      year: '2024',
      citations: 127
    },
    {
      title: 'Ethical Considerations in Healthcare AI',
      journal: 'AI in Medicine',
      year: '2024',
      citations: 89
    },
    {
      title: 'Personalized Learning Through Neural Networks',
      journal: 'Educational Technology Research',
      year: '2023',
      citations: 156
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center mb-6"
            >
              <Microscope className="w-16 h-16 text-purple-600 dark:text-purple-400" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6"
            >
              Research Division
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 dark:text-gray-400 mb-8"
            >
              Pioneering research into AI and ML solutions for global challenges, from climate change 
              to healthcare, with a focus on practical applications that benefit humanity.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg">
                View Publications
              </Button>
              <Button variant="outline" size="lg">
                Collaborate With Us
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Active Projects */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Active Research Projects"
            subtitle="Current investigations addressing critical global challenges"
            centered
          />
          
          <div className="grid lg:grid-cols-3 gap-8">
            {activeProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="p-8 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                    <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                      {project.status}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-6">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {project.team} researchers
                    </div>
                    <div className="flex items-center">
                      <FileText className="w-4 h-4 mr-1" />
                      {project.publications} papers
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

      {/* Research Areas */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Research Focus Areas"
            subtitle="Core domains where we're making breakthrough discoveries"
            centered
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {researchAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 text-center h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {area.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Publications */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Recent Publications"
            subtitle="Our latest research contributions to the scientific community"
            centered
          />
          
          <div className="max-w-4xl mx-auto space-y-6">
            {publications.map((paper, index) => (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
                        {paper.title}
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 mb-2">
                        {paper.journal}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>{paper.year}</span>
                        <span className="flex items-center">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          {paper.citations} citations
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Read Paper
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Search className="w-16 h-16 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Collaborate With Our Research Team
              </h2>
              <p className="text-xl mb-8 text-purple-100">
                We're always looking for passionate researchers, industry partners, and institutions 
                to join us in solving humanity's greatest challenges through AI.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Academic Partners</h3>
                  <p className="text-purple-200 text-sm">Joint research programs with leading universities</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Industry Collaboration</h3>
                  <p className="text-purple-200 text-sm">Applied research projects with tech companies</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Open Source</h3>
                  <p className="text-purple-200 text-sm">Contributing to the global AI research community</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg">
                  Partner With Us
                </Button>
                <Button variant="outline" size="lg">
                  Join Research Team
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Research;