export default function Template07Professional({ data, continentRules }) {
  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">{data.personal?.fullName}</h1>
            <div className="flex gap-3 text-xs text-gray-600 mb-6">
              {data.personal?.email && <span>{data.personal.email}</span>}
              {data.personal?.phone && <span>•</span>}
              {data.personal?.phone && <span>{data.personal.phone}</span>}
            </div>

            {data.summary && (
              <div className="mb-6">
                <h2 className="text-xs font-bold text-gray-900 uppercase mb-2">Professional Profile</h2>
                <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
              </div>
            )}

            {data.experience?.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xs font-bold text-gray-900 uppercase mb-3">Experience</h2>
                {data.experience.map((exp, i) => (
                  <div key={i} className="mb-4">
                    <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                    <p className="text-xs text-gray-700">{exp.company} • {exp.location}</p>
                    <p className="text-xs text-gray-600 mb-1">{exp.startDate} – {exp.endDate}</p>
                    {exp.description && <p className="text-xs text-gray-700 whitespace-pre-line">{exp.description}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {data.education?.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xs font-bold text-gray-900 uppercase mb-2">Education</h2>
                {data.education.map((edu, i) => (
                  <div key={i} className="text-xs mb-3">
                    <p className="font-bold text-gray-900">{edu.degree}</p>
                    <p className="text-gray-700">{edu.school}</p>
                    <p className="text-gray-600">{edu.year}</p>
                  </div>
                ))}
              </div>
            )}

            {data.skills && (
              <div>
                <h2 className="text-xs font-bold text-gray-900 uppercase mb-2">Skills</h2>
                <p className="text-xs text-gray-700 leading-relaxed">{data.skills}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
