export default function Template06Executive({ data, continentRules }) {
  return (
    <div className="bg-gradient-to-r from-slate-900 to-slate-800 w-full" style={{ minHeight: '11in' }}>
      <div className="flex h-full">
        <div className="w-full bg-white">
          <div className="h-24 bg-gradient-to-r from-red-600 to-red-700"></div>
          <div className="px-8 py-6">
            <div className="relative -mt-16 mb-6">
              <h1 className="text-4xl font-bold text-white mb-2">{data.personal?.fullName}</h1>
              <div className="text-sm text-gray-200 space-y-1">
                {data.personal?.email && <p>{data.personal.email}</p>}
                {data.personal?.phone && <p>{data.personal.phone}</p>}
                {data.personal?.location && <p>{data.personal.location}</p>}
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {data.summary && (
                <div>
                  <h2 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-2">Executive Summary</h2>
                  <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
                </div>
              )}

              {data.experience?.length > 0 && (
                <div>
                  <h2 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-3">Professional Experience</h2>
                  {data.experience.map((exp, i) => (
                    <div key={i} className="mb-4 pb-3 border-b border-gray-200">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                          <p className="font-semibold text-red-600 text-xs">{exp.company}</p>
                        </div>
                        <span className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</span>
                      </div>
                      {exp.description && <p className="text-xs text-gray-700 mt-2 whitespace-pre-line">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              )}

              {data.education?.length > 0 && (
                <div>
                  <h2 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-2">Education</h2>
                  {data.education.map((edu, i) => (
                    <div key={i} className="text-xs mb-2">
                      <p className="font-bold text-gray-900">{edu.degree}</p>
                      <p className="text-gray-700">{edu.school}, {edu.year}</p>
                    </div>
                  ))}
                </div>
              )}

              {data.skills && (
                <div>
                  <h2 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-2">Core Competencies</h2>
                  <p className="text-xs text-gray-700">{data.skills}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
