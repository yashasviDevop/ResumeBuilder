export default function Template15Functional({ data, continentRules }) {
  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{data.personal?.fullName}</h1>
          <div className="text-xs text-gray-600 mt-1">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span> | {data.personal.phone}</span>}
            {data.personal?.location && <span> | {data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="bg-gray-50 p-4 rounded-lg mb-6 border-l-4 border-green-600">
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            {data.experience?.length > 0 && (
              <div className="mb-6">
                <h2 className="text-sm font-bold text-gray-900 uppercase mb-3 pb-2 border-b-2 border-green-600">Employment History</h2>
                {data.experience.map((exp, i) => (
                  <div key={i} className="mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                        <p className="text-xs text-gray-700">{exp.company}</p>
                      </div>
                      <span className="text-xs text-gray-600">{exp.startDate}</span>
                    </div>
                    {exp.description && <p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {data.skills && (
              <div className="mb-6">
                <h2 className="text-sm font-bold text-gray-900 uppercase mb-2 pb-2 border-b-2 border-green-600">Skills</h2>
                <div className="space-y-1">
                  {data.skills.split(',').map((skill, i) => (
                    <div key={i} className="text-xs text-gray-700">• {skill.trim()}</div>
                  ))}
                </div>
              </div>
            )}

            {data.education?.length > 0 && (
              <div>
                <h2 className="text-sm font-bold text-gray-900 uppercase mb-2 pb-2 border-b-2 border-green-600">Education</h2>
                {data.education.map((edu, i) => (
                  <div key={i} className="text-xs mb-2">
                    <p className="font-semibold text-gray-900 text-xs">{edu.degree}</p>
                    <p className="text-gray-700 text-xs">{edu.school}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
