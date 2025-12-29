export default function Template10Elegant({ data, continentRules }) {
  return (
    <div className="bg-white p-10 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <p className="text-xs text-gray-600 uppercase tracking-wider font-semibold mb-2">Welcome to</p>
          <h1 className="text-3xl font-light text-gray-900 mb-2">{data.personal?.fullName}</h1>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-transparent mb-4"></div>
          <div className="flex flex-wrap gap-4 text-xs text-gray-700">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-8">
            <p className="text-xs text-gray-700 leading-relaxed italic border-l-4 border-blue-500 pl-4">"{data.summary}"</p>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div className="mb-8">
            <p className="text-xs text-gray-600 uppercase tracking-wider font-semibold mb-4">Experience</p>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-6">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-semibold text-gray-900">{exp.title}</h3>
                  <span className="text-xs text-gray-500">{exp.startDate} – {exp.endDate}</span>
                </div>
                <p className="text-xs text-gray-600 font-medium">{exp.company}</p>
                {exp.description && <p className="text-xs text-gray-700 mt-2 leading-relaxed whitespace-pre-line">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {data.education?.length > 0 && (
          <div className="mb-8">
            <p className="text-xs text-gray-600 uppercase tracking-wider font-semibold mb-4">Education</p>
            {data.education.map((edu, i) => (
              <div key={i} className="mb-4">
                <h3 className="text-sm font-semibold text-gray-900">{edu.degree}</h3>
                <p className="text-xs text-gray-600">{edu.school} • {edu.year}</p>
              </div>
            ))}
          </div>
        )}

        {data.skills && (
          <div>
            <p className="text-xs text-gray-600 uppercase tracking-wider font-semibold mb-2">Expertise</p>
            <p className="text-xs text-gray-700 leading-relaxed">{data.skills}</p>
          </div>
        )}
      </div>
    </div>
  );
}
