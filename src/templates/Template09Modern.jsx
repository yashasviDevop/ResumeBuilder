export default function Template09Modern({ data, continentRules }) {
  return (
    <div className="bg-white w-full" style={{ minHeight: '11in' }}>
      <div className="h-32 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
      <div className="px-8 py-6 max-w-4xl">
        <div className="relative -mt-20 mb-8">
          <h1 className="text-4xl font-black text-white mb-2">{data.personal?.fullName}</h1>
          <div className="flex gap-3 text-sm text-gray-100">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span>•</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span>•</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-6">
            <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest mb-2">About</h2>
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.skills && (
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div>
              <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest mb-2">Key Skills</h2>
              <p className="text-xs text-gray-700">{data.skills}</p>
            </div>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest mb-3">Experience</h2>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-4 pb-3 border-b border-gray-200">
                <div className="flex justify-between">
                  <div>
                    <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                    <p className="text-xs text-cyan-600 font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-600">{exp.startDate}</span>
                </div>
                {exp.description && <p className="text-xs text-gray-700 mt-2 whitespace-pre-line">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {data.education?.length > 0 && (
          <div>
            <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest mb-3">Education</h2>
            {data.education.map((edu, i) => (
              <div key={i} className="text-xs mb-2">
                <p className="font-bold text-gray-900">{edu.degree}</p>
                <p className="text-gray-700">{edu.school} • {edu.year}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
