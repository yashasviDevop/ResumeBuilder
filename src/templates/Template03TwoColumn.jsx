export default function Template03TwoColumn({ data, continentRules }) {
  return (
    <div className="bg-white w-full flex" style={{ minHeight: '11in' }}>
      <div className="w-1/3 bg-gradient-to-b from-blue-600 to-blue-800 text-white p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1">{data.personal?.fullName}</h1>
          <div className="text-xs text-blue-100 space-y-1">
            {data.personal?.email && <p>{data.personal.email}</p>}
            {data.personal?.phone && <p>{data.personal.phone}</p>}
            {data.personal?.location && <p>{data.personal.location}</p>}
          </div>
        </div>

        {data.skills && (
          <div className="mb-8">
            <h3 className="text-sm font-bold mb-2 border-b border-blue-300 pb-1">SKILLS</h3>
            <p className="text-xs text-blue-100 leading-relaxed">{data.skills}</p>
          </div>
        )}

        {data.education?.length > 0 && (
          <div>
            <h3 className="text-sm font-bold mb-2 border-b border-blue-300 pb-1">EDUCATION</h3>
            {data.education.map((edu, i) => (
              <div key={i} className="text-xs mb-3">
                <p className="font-semibold">{edu.degree}</p>
                <p className="text-blue-100">{edu.school}</p>
                <p className="text-blue-200 text-xs">{edu.year}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="w-2/3 p-6">
        {data.summary && (
          <div className="mb-6">
            <h2 className="text-sm font-bold text-gray-900 mb-2 uppercase">Professional Summary</h2>
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-3 uppercase">Experience</h2>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                    <p className="text-xs text-gray-700">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-600 whitespace-nowrap ml-2">{exp.startDate}</span>
                </div>
                {exp.description && <p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
