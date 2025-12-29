import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, FileCheck, Sparkles, Download, ArrowRight } from 'lucide-react';

export default function Services() {
  const steps = [
    {
      number: '01',
      title: 'Select Your Continent',
      description: 'Choose your target job market from 7 global regions. Each region has specific resume standards and expectations.',
      icon: <Globe className="w-16 h-16" />
    },
    {
      number: '02',
      title: 'Pick Resume Format',
      description: 'Select from Reverse-Chronological, Functional, Hybrid, Europass, or Academic formats based on your needs.',
      icon: <FileCheck className="w-16 h-16" />
    },
    {
      number: '03',
      title: 'Customize Your Design',
      description: 'Choose from 20 professionally designed templates. Each template is ATS-optimized and recruiter-approved.',
      icon: <Sparkles className="w-16 h-16" />
    },
    {
      number: '04',
      title: 'Export & Apply',
      description: 'Download your resume as a high-quality PDF and start applying to your dream jobs with confidence.',
      icon: <Download className="w-16 h-16" />
    }
  ];

  const continentFeatures = [
    {
      continent: 'Asia',
      standards: ['Photo often recommended', 'Flexible formatting', '2-3 pages acceptable', 'Personal details expected']
    },
    {
      continent: 'North America',
      standards: ['No photos allowed', '1-2 pages strictly', 'ATS optimization critical', 'Achievement-focused']
    },
    {
      continent: 'Europe',
      standards: ['Europass format popular', 'Photo commonly included', 'Structured presentation', 'Language skills important']
    },
    {
      continent: 'Oceania',
      standards: ['No photos recommended', 'Achievement-focused', '2-3 pages acceptable', 'Results-driven content']
    },
    {
      continent: 'Middle East',
      standards: ['Photo often required', 'Comprehensive details', 'Visa status important', 'Nationality disclosure']
    },
    {
      continent: 'South America',
      standards: ['Photo commonly included', 'Language skills valued', 'Flexible formatting', 'Cultural adaptability']
    },
    {
      continent: 'Africa',
      standards: ['Simple formatting', 'Skills-based focus', 'Volunteer experience valued', 'NGO sector adaptations']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Professional Resume Building Services
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Create ATS-optimized resumes tailored to global hiring standards
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Four simple steps to create your professional resume
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-lg"
              >
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center text-3xl font-bold">
                    {step.number}
                  </div>
                </div>
                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-lg">{step.description}</p>
                </div>
                <div className="text-blue-600 flex-shrink-0">
                  {step.icon}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Continent-Specific Standards
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our resume builder automatically applies regional hiring standards to maximize your chances of getting shortlisted
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {continentFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 pb-3 border-b-2 border-blue-600">
                  {feature.continent}
                </h3>
                <ul className="space-y-2">
                  {feature.standards.map((standard, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{standard}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white p-12 rounded-3xl shadow-2xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why ATS Optimization Matters
              </h2>
              <p className="text-lg mb-6 text-blue-100">
                75% of resumes never reach human recruiters. They're filtered by Applicant Tracking Systems (ATS).
                Our resume builder ensures your resume passes ATS screening and reaches hiring managers.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">75%</div>
                  <p className="text-sm text-blue-100">Resumes rejected by ATS</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">20+</div>
                  <p className="text-sm text-blue-100">Professional templates</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">7</div>
                  <p className="text-sm text-blue-100">Global regions covered</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start Building Your Resume Now
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              No sign-up required. Create your professional resume in minutes.
            </p>
            <Link
              to="/resume-maker"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Open Resume Builder <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-2">Global ATS-Friendly Resume Builder</p>
          <p className="text-sm">Build professional resumes optimized for worldwide hiring standards</p>
        </div>
      </footer>
    </div>
  );
}
