export default function Template05Minimal({ data, continentRules }) {
  return (
    <div className="bg-white p-6 w-full" style={{ minHeight: '11in', fontFamily: 'Georgia, serif' }}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-normal text-gray-900">{data.personal?.fullName}</h1>
          <div className="text-xs text-gray-600 mt-2 space-x-2">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span className="text-gray-400">•</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span className="text-gray-400">•</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-5 text-xs text-gray-700 leading-relaxed">
            {data.summary}
          </div>
        )}

        {data.experience?.length > 0 && (
          <div className="mb-5">
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <div className="text-xs">
                  <span className="font-semibold text-gray-900">{exp.title}</span>
                  <span className="text-gray-600"> at {exp.company}</span>
                </div>
                <div className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</div>
                {exp.description && <div className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</div>}
              </div>
            ))}
          </div>
        )}

        {data.education?.length > 0 && (
          <div className="mb-5">
            {data.education.map((edu, i) => (
              <div key={i} className="text-xs mb-2">
                <span className="font-semibold text-gray-900">{edu.degree}</span>
                <span className="text-gray-600"> • {edu.school} ({edu.year})</span>
              </div>
            ))}
          </div>
        )}

        {data.skills && (
          <div className="text-xs text-gray-700">
            <span className="font-semibold text-gray-900">Skills: </span>
            {data.skills}
          </div>
        )}
      </div>
    </div>
  );
}
