import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

export default function ReverseChronologicalForm({ data, onChange, continentRules }) {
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
            placeholder="Location (City, Country) *"
            value={data.personal?.location || ''}
            onChange={(e) => handleChange('personal', undefined, 'location', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="url"
            placeholder="LinkedIn (optional)"
            value={data.personal?.linkedin || ''}
            onChange={(e) => handleChange('personal', undefined, 'linkedin', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="url"
            placeholder="Portfolio/Website (optional)"
            value={data.personal?.website || ''}
            onChange={(e) => handleChange('personal', undefined, 'website', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          {continentRules?.photoAllowed && (
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Photo URL {continentRules?.photoRecommended && '(Recommended)'}
              </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                  handleChange(
                  'personal',
                  undefined,
                  'photo',
                    e.target.files[0]
                    )
                    }
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />

            </div>
          )}

          {continentRules?.personalDetailsRequired?.includes('dateOfBirth') && (
            <input
              type="date"
              placeholder="Date of Birth"
              value={data.personal?.dateOfBirth || ''}
              onChange={(e) => handleChange('personal', undefined, 'dateOfBirth', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          )}

          {continentRules?.personalDetailsRequired?.includes('nationality') && (
            <input
              type="text"
              placeholder="Nationality"
              value={data.personal?.nationality || ''}
              onChange={(e) => handleChange('personal', undefined, 'nationality', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          )}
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
          placeholder="Write a compelling summary of your professional background and key achievements..."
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
          <h3 className="text-lg font-semibold">Work Experience</h3>
          <button
            onClick={() => addItem('experience')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add Experience
          </button>
        </div>
        {data.experience?.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 border border-gray-200 rounded-lg relative"
          >
            <button
              onClick={() => removeItem('experience', index)}
              className="absolute top-4 right-4 text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
            <div className="space-y-3 pr-8">
              <input
                type="text"
                placeholder="Job Title *"
                value={exp.title || ''}
                onChange={(e) => handleChange('experience', index, 'title', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Company Name *"
                value={exp.company || ''}
                onChange={(e) => handleChange('experience', index, 'company', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Start Date (e.g., Jan 2020)"
                  value={exp.startDate || ''}
                  onChange={(e) => handleChange('experience', index, 'startDate', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="End Date (or 'Present')"
                  value={exp.endDate || ''}
                  onChange={(e) => handleChange('experience', index, 'endDate', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <input
                type="text"
                placeholder="Location"
                value={exp.location || ''}
                onChange={(e) => handleChange('experience', index, 'location', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="• Achievement 1&#10;• Achievement 2&#10;• Achievement 3"
                value={exp.description || ''}
                onChange={(e) => handleChange('experience', index, 'description', e.target.value)}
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
            className="mb-6 p-4 border border-gray-200 rounded-lg relative"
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
                placeholder="Degree *"
                value={edu.degree || ''}
                onChange={(e) => handleChange('education', index, 'degree', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="School/University *"
                value={edu.school || ''}
                onChange={(e) => handleChange('education', index, 'school', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Graduation Year"
                  value={edu.year || ''}
                  onChange={(e) => handleChange('education', index, 'year', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={edu.location || ''}
                  onChange={(e) => handleChange('education', index, 'location', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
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
        <h3 className="text-lg font-semibold mb-4">Skills</h3>
        <textarea
          placeholder="Enter your skills separated by commas (e.g., JavaScript, React, Node.js, Project Management)"
          value={data.skills || ''}
          onChange={(e) => onChange({ ...data, skills: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </motion.section>
    </div>
  );
}
