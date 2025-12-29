export default function Template20Classic2Col({ data, continentRules }) {
  return (
    <div className="bg-white w-full flex" style={{ minHeight: '11in' }}>
      <div className="w-1/3 bg-gray-800 text-white p-6">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-white mb-1">{data.personal?.fullName}</h1>
          <div className="w-6 h-0.5 bg-blue-400 mb-4"></div>
          <div className="text-xs text-gray-300 space-y-1">
            {data.personal?.email && <p>{data.personal.email}</p>}
            {data.personal?.phone && <p>{data.personal.phone}</p>}
            {data.personal?.location && <p>{data.personal.location}</p>}
          </div>
        </div>

        {data.skills && (
          <div className="mb-8">
            <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-3">Skills</h3>
            <div className="space-y-1">
              {data.skills.split(',').map((skill, i) => (
                <p key={i} className="text-xs text-gray-300">• {skill.trim()}</p>
              ))}
            </div>
          </div>
        )}

        {data.education?.length > 0 && (
          <div>
            <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-3">Education</h3>
            {data.education.map((edu, i) => (
              <div key={i} className="mb-4 text-xs">
                <p className="font-semibold text-white">{edu.degree}</p>
                <p className="text-gray-400">{edu.school}</p>
                <p className="text-gray-500">{edu.year}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="w-2/3 p-6">
        {data.summary && (
          <div className="mb-6 pb-6 border-b-2 border-gray-300">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Professional Summary</h2>
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div>
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4">Experience</h2>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-5 pb-4 border-b border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                    <p className="text-xs text-gray-700 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-600 whitespace-nowrap ml-4">{exp.startDate}</span>
                </div>
                {exp.description && <p className="text-xs text-gray-700 mt-2 leading-relaxed whitespace-pre-line">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
