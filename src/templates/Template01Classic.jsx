export default function Template01Classic({ data, continentRules }) {
  const colors = { primary: '#2563eb', secondary: '#64748b', text: '#1e293b' };

  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-4xl mx-auto">
        <div className="border-b-2 border-blue-600 pb-4 mb-6">
          <h1 className="text-4xl font-bold text-blue-600">{data.personal?.fullName}</h1>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span>|</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span>|</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-2">PROFESSIONAL SUMMARY</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-3">PROFESSIONAL EXPERIENCE</h2>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-gray-900">{exp.title}</p>
                    <p className="font-semibold text-gray-700">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-600">{exp.startDate} – {exp.endDate}</span>
                </div>
                {exp.description && (
                  <p className="text-sm text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {data.education?.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-3">EDUCATION</h2>
            {data.education.map((edu, i) => (
              <div key={i} className="mb-3">
                <p className="font-bold text-gray-900">{edu.degree}</p>
                <p className="text-gray-700">{edu.school}</p>
                <p className="text-sm text-gray-600">{edu.year}</p>
              </div>
            ))}
          </div>
        )}

        {data.skills && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-2">SKILLS</h2>
            <p className="text-sm text-gray-700">{data.skills}</p>
          </div>
        )}
      </div>
    </div>
  );
}
