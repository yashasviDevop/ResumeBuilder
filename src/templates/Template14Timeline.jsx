export default function Template14Timeline({ data, continentRules }) {
  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">{data.personal?.fullName}</h1>
          <div className="flex justify-center gap-3 text-xs text-gray-600">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span>•</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span>•</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-8 text-center">
            <p className="text-xs text-gray-700 leading-relaxed italic">{data.summary}</p>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-bold text-gray-900 mb-4 text-center uppercase">Professional Timeline</h2>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-400"></div>
              {data.experience.map((exp, i) => (
                <div key={i} className="mb-6 ml-16">
                  <div className="absolute -left-2 mt-1 w-4 h-4 bg-blue-600 rounded-full border-2 border-white"></div>
                  <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                  <p className="text-xs text-blue-600 font-semibold">{exp.company}</p>
                  <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                  {exp.description && <p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {data.education?.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-3 uppercase">Education</h2>
            {data.education.map((edu, i) => (
              <div key={i} className="text-xs mb-3">
                <p className="font-bold text-gray-900">{edu.degree}</p>
                <p className="text-gray-700">{edu.school} • {edu.year}</p>
              </div>
            ))}
          </div>
        )}

        {data.skills && (
          <div className="mt-6">
            <h2 className="text-sm font-bold text-gray-900 mb-2 uppercase">Competencies</h2>
            <p className="text-xs text-gray-700">{data.skills}</p>
          </div>
        )}
      </div>
    </div>
  );
}
