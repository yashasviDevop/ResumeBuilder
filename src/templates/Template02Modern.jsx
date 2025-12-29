export default function Template02Modern({ data, continentRules }) {
  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{data.personal?.fullName}</h1>
          <div className="flex justify-center gap-3 mt-2 text-xs text-gray-600">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span>•</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span>•</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        <div className="space-y-6">
          {data.summary && (
            <div>
              <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Summary</h2>
              <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
            </div>
          )}

          {data.skills && (
            <div>
              <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Core Skills</h2>
              <p className="text-xs text-gray-700">{data.skills}</p>
            </div>
          )}

          {data.experience?.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Experience</h2>
              {data.experience.map((exp, i) => (
                <div key={i} className="mb-3 text-xs">
                  <div className="font-semibold text-gray-900 flex justify-between">
                    <span>{exp.title}</span>
                    <span className="text-gray-600 font-normal">{exp.startDate}</span>
                  </div>
                  <div className="text-gray-700 font-medium">{exp.company}</div>
                  {exp.description && <p className="text-gray-600 mt-1 whitespace-pre-line">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}

          {data.education?.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Education</h2>
              {data.education.map((edu, i) => (
                <div key={i} className="text-xs mb-2">
                  <div className="font-semibold text-gray-900">{edu.degree}</div>
                  <div className="text-gray-700">{edu.school} • {edu.year}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
