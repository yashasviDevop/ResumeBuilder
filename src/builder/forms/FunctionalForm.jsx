import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

export default function FunctionalForm({ data, onChange, continentRules }) {
  const handleChange = (section, index, field, value) => {
    const newData = { ...data };
    if (index !== undefined) {
      if (!newData[section]) newData[section] = [];
      if (!newData[section][index]) newData[section][index] = {};
      newData[section][index][field] = value;
    } else {
      if (!newData[section]) newData[section] = {};
      newData[section][field] = value;
    }
    onChange(newData);
  };

  const addItem = (section) => {
    const newData = { ...data };
    if (!newData[section]) newData[section] = [];
    newData[section].push({});
    onChange(newData);
  };

  const removeItem = (section, index) => {
    const newData = { ...data };
    newData[section].splice(index, 1);
    onChange(newData);
  };

  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-lg shadow-sm"
      >
        <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name *"
            value={data.personal?.fullName || ''}
            onChange={(e) => handleChange('personal', undefined, 'fullName', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="email"
            placeholder="Email *"
            value={data.personal?.email || ''}
            onChange={(e) => handleChange('personal', undefined, 'email', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="tel"
            placeholder="Phone *"
            value={data.personal?.phone || ''}
            onChange={(e) => handleChange('personal', undefined, 'phone', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Location *"
            value={data.personal?.location || ''}
            onChange={(e) => handleChange('personal', undefined, 'location', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white p-6 rounded-lg shadow-sm"
      >
        <h3 className="text-lg font-semibold mb-4">Professional Summary</h3>
        <textarea
          placeholder="Highlight your key skills and what makes you an ideal candidate..."
          value={data.summary || ''}
          onChange={(e) => onChange({ ...data, summary: e.target.value })}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white p-6 rounded-lg shadow-sm"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Core Competencies / Skill Categories</h3>
          <button
            onClick={() => addItem('skillCategories')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add Category
          </button>
        </div>
        {data.skillCategories?.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 border border-gray-200 rounded-lg relative"
          >
            <button
              onClick={() => removeItem('skillCategories', index)}
              className="absolute top-4 right-4 text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
            <div className="space-y-3 pr-8">
              <input
                type="text"
                placeholder="Skill Category (e.g., Project Management, Technical Skills)"
                value={category.name || ''}
                onChange={(e) => handleChange('skillCategories', index, 'name', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-semibold"
              />
              <textarea
                placeholder="• Key achievement or example&#10;• Another achievement&#10;• Third achievement"
                value={category.achievements || ''}
                onChange={(e) => handleChange('skillCategories', index, 'achievements', e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </motion.div>
        ))}
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white p-6 rounded-lg shadow-sm"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Work History (Brief)</h3>
          <button
            onClick={() => addItem('workHistory')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add Position
          </button>
        </div>
        {data.workHistory?.map((work, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 p-4 border border-gray-200 rounded-lg relative"
          >
            <button
              onClick={() => removeItem('workHistory', index)}
              className="absolute top-4 right-4 text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
            <div className="grid grid-cols-2 gap-3 pr-8">
              <input
                type="text"
                placeholder="Job Title"
                value={work.title || ''}
                onChange={(e) => handleChange('workHistory', index, 'title', e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Company"
                value={work.company || ''}
                onChange={(e) => handleChange('workHistory', index, 'company', e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Years (e.g., 2018-2021)"
                value={work.years || ''}
                onChange={(e) => handleChange('workHistory', index, 'years', e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Location"
                value={work.location || ''}
                onChange={(e) => handleChange('workHistory', index, 'location', e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </motion.div>
        ))}
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white p-6 rounded-lg shadow-sm"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Education</h3>
          <button
            onClick={() => addItem('education')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add Education
          </button>
        </div>
        {data.education?.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 p-4 border border-gray-200 rounded-lg relative"
          >
            <button
              onClick={() => removeItem('education', index)}
              className="absolute top-4 right-4 text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
            <div className="space-y-3 pr-8">
              <input
                type="text"
                placeholder="Degree"
                value={edu.degree || ''}
                onChange={(e) => handleChange('education', index, 'degree', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Institution"
                value={edu.school || ''}
                onChange={(e) => handleChange('education', index, 'school', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Year"
                value={edu.year || ''}
                onChange={(e) => handleChange('education', index, 'year', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}
