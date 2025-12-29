import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, Eye } from 'lucide-react';
import html2pdf from 'html2pdf.js';

import { asiaConfig } from '../builder/templates/asia';
import { northAmericaConfig } from '../builder/templates/northAmerica';
import { europeConfig } from '../builder/templates/europe';
import { oceaniaConfig } from '../builder/templates/oceania';
import { middleEastConfig } from '../builder/templates/middleEast';
import { southAmericaConfig } from '../builder/templates/southAmerica';
import { africaConfig } from '../builder/templates/africa';

import ReverseChronologicalForm from '../builder/forms/ReverseChronologicalForm';
import FunctionalForm from '../builder/forms/FunctionalForm';
import HybridForm from '../builder/forms/HybridForm';
import EuropassForm from '../builder/forms/EuropassForm';
import AcademicForm from '../builder/forms/AcademicForm';

import { templates } from '../builder/resume-templates/templateConfig';

const continents = [
  { id: 'asia', name: 'Asia', config: asiaConfig, icon: '🌏' },
  { id: 'north-america', name: 'North America', config: northAmericaConfig, icon: '🌎' },
  { id: 'europe', name: 'Europe', config: europeConfig, icon: '🇪🇺' },
  { id: 'oceania', name: 'Oceania', config: oceaniaConfig, icon: '🌊' },
  { id: 'middle-east', name: 'Middle East', config: middleEastConfig, icon: '🌍' },
  { id: 'south-america', name: 'South America', config: southAmericaConfig, icon: '🗺️' },
  { id: 'africa', name: 'Africa', config: africaConfig, icon: '🦁' }
];

export default function ResumeMaker() {
  const [step, setStep] = useState(1);
  const [selectedContinent, setSelectedContinent] = useState(null);
  const [selectedResumeType, setSelectedResumeType] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [resumeData, setResumeData] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const resumeRef = useRef(null);

  const continentConfig = continents.find(c => c.id === selectedContinent)?.config;

  const handleContinentSelect = (continentId) => {
    setSelectedContinent(continentId);
    setSelectedResumeType(null);
    setStep(2);
  };

  const handleResumeTypeSelect = (typeId) => {
    setSelectedResumeType(typeId);
    setResumeData({});
    setStep(3);
  };

  const renderForm = () => {
    const formProps = {
      data: resumeData,
      onChange: setResumeData,
      continentRules: continentConfig?.rules
    };

    switch (selectedResumeType) {
      case 'reverse-chronological':
        return <ReverseChronologicalForm {...formProps} />;
      case 'functional':
        return <FunctionalForm {...formProps} />;
      case 'hybrid':
        return <HybridForm {...formProps} />;
      case 'europass':
        return <EuropassForm {...formProps} />;
      case 'academic':
        return <AcademicForm {...formProps} />;
      default:
        return null;
    }
  };

  const exportToPDF = async () => {
    const element = resumeRef.current;
    const opt = {
      margin: 0,
      filename: `${resumeData.personal?.fullName || 'resume'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('PDF export failed:', error);
      alert('Failed to export PDF. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Build Your ATS-Friendly Resume</h1>
          <p className="text-gray-600">Follow the steps to create a professional resume optimized for your region</p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {s}
                </div>
                {s < 3 && <ChevronRight className="mx-2 text-gray-400" />}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-2xl font-bold text-center mb-6">Step 1: Select Your Continent</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {continents.map((continent) => (
                  <motion.button
                    key={continent.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleContinentSelect(continent.id)}
                    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-blue-500"
                  >
                    <div className="text-5xl mb-3">{continent.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900">{continent.name}</h3>
                    <p className="text-sm text-gray-600 mt-2">
                      {continent.config.resumeTypes.length} resume formats available
                    </p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && continentConfig && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <button
                onClick={() => setStep(1)}
                className="mb-4 flex items-center text-blue-600 hover:text-blue-700"
              >
                <ChevronLeft size={20} /> Back
              </button>
              <h2 className="text-2xl font-bold text-center mb-4">Step 2: Select Resume Type</h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-900 mb-2">Regional Hiring Standards for {continentConfig.continent}</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  {continentConfig.culturalNotes.map((note, index) => (
                    <li key={index}>• {note}</li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {continentConfig.resumeTypes.map((type) => (
                  <motion.button
                    key={type.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleResumeTypeSelect(type.id)}
                    className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 text-left ${
                      type.recommended ? 'border-green-500 bg-green-50' : 'border-transparent hover:border-blue-500'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-3xl">{type.icon}</span>
                      {type.recommended && (
                        <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                          Recommended
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{type.name}</h3>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-7xl mx-auto"
            >
              <button
                onClick={() => setStep(2)}
                className="mb-4 flex items-center text-blue-600 hover:text-blue-700"
              >
                <ChevronLeft size={20} /> Back
              </button>
              <h2 className="text-2xl font-bold text-center mb-6">Step 3: Fill Your Information</h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h3 className="font-semibold mb-3">Choose Template Design</h3>
                    <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
                      {templates.map((template) => (
                        <button
                          key={template.id}
                          onClick={() => setSelectedTemplate(template)}
                          className={`p-3 rounded-lg border-2 text-left transition-all ${
                            selectedTemplate.id === template.id
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-400'
                          }`}
                        >
                          <div className="font-semibold text-sm mb-1">{template.name}</div>
                          <div className="text-xs text-gray-600">{template.layout}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="overflow-y-auto max-h-[calc(100vh-400px)]">
                    {renderForm()}
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setShowPreview(!showPreview)}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Eye size={20} />
                      {showPreview ? 'Hide Preview' : 'Show Preview'}
                    </button>
                    <button
                      onClick={exportToPDF}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Download size={20} />
                      Export to PDF
                    </button>
                  </div>
                </div>

                <div className={`${showPreview ? 'block' : 'hidden lg:block'}`}>
                  <div className="sticky top-4 bg-gray-100 p-4 rounded-lg shadow-lg overflow-auto max-h-[calc(100vh-100px)]">
                    <h3 className="font-semibold mb-3 text-center">Live Preview</h3>
                    <div className="bg-white rounded-lg shadow-2xl overflow-hidden" style={{ transform: 'scale(0.6)', transformOrigin: 'top center' }}>
                      <div ref={resumeRef}>
                        {selectedTemplate.component &&
                          selectedTemplate.component({
                            data: resumeData,
                            continentRules: continentConfig?.rules
                          })
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
