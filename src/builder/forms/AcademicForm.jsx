import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

export default function AcademicForm({ data, onChange, continentRules }) {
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
            placeholder="Phone"
            value={data.personal?.phone || ''}
            onChange={(e) => handleChange('personal', undefined, 'phone', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Location"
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
                placeholder="Degree (e.g., Ph.D. in Physics)"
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
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Year"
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
              <input
                type="text"
                placeholder="Thesis/Dissertation Title"
                value={edu.thesis || ''}
                onChange={(e) => handleChange('education', index, 'thesis', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Advisor"
                value={edu.advisor || ''}
                onChange={(e) => handleChange('education', index, 'advisor', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </motion.div>
        ))}
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white p-6 rounded-lg shadow-sm"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Research Experience</h3>
          <button
            onClick={() => addItem('research')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add Research
          </button>
        </div>
        {data.research?.map((res, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 border border-gray-200 rounded-lg relative"
          >
            <button
              onClick={() => removeItem('research', index)}
              className="absolute top-4 right-4 text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
            <div className="space-y-3 pr-8">
              <input
                type="text"
                placeholder="Position"
                value={res.position || ''}
                onChange={(e) => handleChange('research', index, 'position', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Institution"
                value={res.institution || ''}
                onChange={(e) => handleChange('research', index, 'institution', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Start Date"
                  value={res.startDate || ''}
                  onChange={(e) => handleChange('research', index, 'startDate', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="End Date"
                  value={res.endDate || ''}
                  onChange={(e) => handleChange('research', index, 'endDate', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <textarea
                placeholder="Research description and achievements"
                value={res.description || ''}
                onChange={(e) => handleChange('research', index, 'description', e.target.value)}
                rows={3}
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
          <h3 className="text-lg font-semibold">Publications</h3>
          <button
            onClick={() => addItem('publications')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add Publication
          </button>
        </div>
        {data.publications?.map((pub, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 p-4 border border-gray-200 rounded-lg relative"
          >
            <button
              onClick={() => removeItem('publications', index)}
              className="absolute top-4 right-4 text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
            <div className="space-y-3 pr-8">
              <textarea
                placeholder="Full citation (APA, MLA, or Chicago format)"
                value={pub.citation || ''}
                onChange={(e) => handleChange('publications', index, 'citation', e.target.value)}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
          <h3 className="text-lg font-semibold">Teaching Experience</h3>
          <button
            onClick={() => addItem('teaching')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add Teaching
          </button>
        </div>
        {data.teaching?.map((teach, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 p-4 border border-gray-200 rounded-lg relative"
          >
            <button
              onClick={() => removeItem('teaching', index)}
              className="absolute top-4 right-4 text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
            <div className="space-y-3 pr-8">
              <input
                type="text"
                placeholder="Course Name"
                value={teach.course || ''}
                onChange={(e) => handleChange('teaching', index, 'course', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Institution"
                value={teach.institution || ''}
                onChange={(e) => handleChange('teaching', index, 'institution', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Semester/Year"
                value={teach.period || ''}
                onChange={(e) => handleChange('teaching', index, 'period', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}
