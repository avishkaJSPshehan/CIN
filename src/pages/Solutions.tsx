import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Rocket, CheckCircle, Star, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';

const Solutions = () => {
  const solutions = [
    {
      title: 'ClimatePredict AI',
      category: 'Sustainability',
      description: 'Advanced weather prediction system using machine learning for agriculture and disaster preparedness.',
      status: 'Production',
      users: '10K+',
      features: ['Real-time predictions', 'API integration', 'Mobile app', '99.9% uptime']
    },
    {
      title: 'MedScan Vision',
      category: 'Healthcare',
      description: 'AI-powered medical imaging analysis for early disease detection and diagnosis assistance.',
      status: 'Beta',
      users: '500+',
      features: ['X-ray analysis', 'MRI scanning', 'Report generation', 'HIPAA compliant']
    },
    {
      title: 'EduPersona',
      category: 'Education',
      description: 'Personalized learning platform that adapts to individual student needs and learning styles.',
      status: 'Development',
      users: 'Coming Soon',
      features: ['Adaptive learning', 'Progress tracking', 'Multi-language', 'Accessibility']
    }
  ];

  const services = [
    {
      icon: Lightbulb,
      title: 'Custom AI Solutions',
      description: 'Tailored AI and ML solutions designed specifically for your business challenges.',
      pricing: 'From $25K'
    },
    {
      icon: Rocket,
      title: 'AI Implementation',
      description: 'End-to-end implementation of AI systems with training and ongoing support.',
      pricing: 'From $15K'
    },
    {
      icon: CheckCircle,
      title: 'AI Consulting',
      description: 'Strategic consulting to identify AI opportunities and develop implementation roadmaps.',
      pricing: 'From $5K'
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Maria Santos',
      role: 'Chief Medical Officer, Regional Hospital',
      content: 'MedScan Vision has revolutionized our diagnostic process, reducing analysis time by 70% while improving accuracy.',
      rating: 5
    },
    {
      name: 'John Chen',
      role: 'CTO, AgriTech Solutions',
      content: 'ClimatePredict AI helped us optimize crop yields and reduce waste by 30%. Outstanding solution.',
      rating: 5
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center mb-6"
            >
              <Rocket className="w-16 h-16 text-green-600 dark:text-green-400" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6"
            >
              Solution Development Division
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 dark:text-gray-400 mb-8"
            >
              Transforming research into impactful products and services that solve real-world problems 
              and improve human life across industries.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg">
                Explore Solutions
              </Button>
              <Button variant="outline" size="lg">
                Request Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solutions Portfolio */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Our Solution Portfolio"
            subtitle="Production-ready AI solutions making a real impact"
            centered
          />
          
          <div className="grid lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="p-8 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
                      {solution.category}
                    </span>
                    <span className={`text-sm font-medium px-2 py-1 rounded ${
                      solution.status === 'Production' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      solution.status === 'Beta' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    }`}>
                      {solution.status}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">
                    {solution.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {solution.description}
                  </p>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Active Users</span>
                      <span className="font-semibold text-slate-800 dark:text-white">{solution.users}</span>
                    </div>
                    
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {solution.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button variant="outline" className="w-full group">
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Professional Services"
            subtitle="Expert AI consulting and custom development services"
            centered
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="p-8 text-center h-full">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      {service.description}
                    </p>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-6">
                      {service.pricing}
                    </div>
                    <Button variant="outline" className="w-full">
                      Get Quote
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Success Stories"
            subtitle="How our solutions are making a difference"
            centered
          />
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.role}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <Lightbulb className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Business with AI?
            </h2>
            <p className="text-xl mb-8 text-green-100">
              Let's discuss how our AI solutions can solve your specific challenges and drive meaningful results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Schedule Consultation
              </Button>
              <Button variant="outline" size="lg">
                View All Solutions
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;