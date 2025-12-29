export default function Template12Bold({ data, continentRules }) {
  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-100 p-6 mb-6">
          <h1 className="text-4xl font-black text-gray-900 mb-2">{data.personal?.fullName}</h1>
          <div className="text-sm text-gray-700 space-x-3">
            {data.personal?.email && <span className="inline-block">{data.personal.email}</span>}
            {data.personal?.phone && <span className="inline-block">|</span>}
            {data.personal?.phone && <span className="inline-block">{data.personal.phone}</span>}
            {data.personal?.location && <span className="inline-block">|</span>}
            {data.personal?.location && <span className="inline-block">{data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-6 pb-6 border-b-4 border-gray-900">
            <h2 className="text-sm font-black text-gray-900 mb-2 uppercase">Profile</h2>
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div className="mb-6 pb-6 border-b-4 border-gray-900">
            <h2 className="text-sm font-black text-gray-900 mb-3 uppercase">Experience</h2>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <p className="font-black text-gray-900 text-xs uppercase">{exp.title}</p>
                <p className="font-bold text-gray-700 text-xs">{exp.company}</p>
                <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                {exp.description && <p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {data.education?.length > 0 && (
          <div className="mb-6 pb-6 border-b-4 border-gray-900">
            <h2 className="text-sm font-black text-gray-900 mb-2 uppercase">Education</h2>
            {data.education.map((edu, i) => (
              <div key={i} className="text-xs mb-2">
                <p className="font-bold text-gray-900">{edu.degree}</p>
                <p className="text-gray-700">{edu.school} • {edu.year}</p>
              </div>
            ))}
          </div>
        )}

        {data.skills && (
          <div>
            <h2 className="text-sm font-black text-gray-900 mb-2 uppercase">Skills</h2>
            <p className="text-xs text-gray-700">{data.skills}</p>
          </div>
        )}
      </div>
    </div>
  );
}
