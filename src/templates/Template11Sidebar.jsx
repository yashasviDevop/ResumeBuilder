export default function Template11Sidebar({ data, continentRules }) {
  return (
    <div className="bg-white w-full flex" style={{ minHeight: '11in' }}>
      <div className="w-2/5 bg-gray-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-1">{data.personal?.fullName}</h1>
        <div className="w-8 h-1 bg-blue-500 mb-4"></div>
        <div className="text-xs text-gray-300 space-y-1 mb-8">
          {data.personal?.email && <p>✉ {data.personal.email}</p>}
          {data.personal?.phone && <p>☎ {data.personal.phone}</p>}
          {data.personal?.location && <p>⚙ {data.personal.location}</p>}
        </div>

        {data.skills && (
          <div className="mb-8">
            <h3 className="text-sm font-bold text-blue-400 mb-3">TECHNICAL SKILLS</h3>
            <p className="text-xs text-gray-300 leading-relaxed">{data.skills}</p>
          </div>
        )}

        {data.education?.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-blue-400 mb-3">DEGREES</h3>
            {data.education.map((edu, i) => (
              <div key={i} className="mb-3 text-xs">
                <p className="font-semibold text-white">{edu.degree}</p>
                <p className="text-gray-400">{edu.school}</p>
                <p className="text-gray-500 text-xs">{edu.year}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="w-3/5 p-6">
        {data.summary && (
          <div className="mb-6">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Summary</h2>
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div>
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Experience</h2>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-4 pb-3 border-b border-gray-200">
                <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                <p className="text-xs text-gray-700 font-medium">{exp.company}</p>
                <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                {exp.description && <p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
