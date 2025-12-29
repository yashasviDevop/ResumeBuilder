export default function Template18Modern2Col({ data, continentRules }) {
  return (
    <div className="bg-white w-full" style={{ minHeight: '11in' }}>
      <div className="grid grid-cols-2 h-full">
        <div className="bg-gradient-to-br from-teal-500 to-teal-600 text-white p-8 flex flex-col">
          <div className="mb-12">
            <h1 className="text-3xl font-black mb-1">{data.personal?.fullName}</h1>
            <div className="w-8 h-1 bg-white"></div>
          </div>

          {data.skills && (
            <div className="mb-8">
              <h3 className="text-xs font-bold uppercase tracking-wider mb-3">Core Skills</h3>
              <p className="text-xs text-teal-100 leading-relaxed">{data.skills}</p>
            </div>
          )}

          {data.education?.length > 0 && (
            <div className="mt-auto">
              <h3 className="text-xs font-bold uppercase tracking-wider mb-3">Education</h3>
              {data.education.map((edu, i) => (
                <div key={i} className="text-xs mb-3">
                  <p className="font-semibold text-white">{edu.degree}</p>
                  <p className="text-teal-100 text-xs">{edu.school}</p>
                  <p className="text-teal-200 text-xs">{edu.year}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-teal-400 text-xs text-teal-100 space-y-1">
            {data.personal?.email && <p>✉ {data.personal.email}</p>}
            {data.personal?.phone && <p>☎ {data.personal.phone}</p>}
            {data.personal?.location && <p>⌚ {data.personal.location}</p>}
          </div>
        </div>

        <div className="p-8">
          {data.summary && (
            <div className="mb-6">
              <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">About</h2>
              <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
            </div>
          )}

          {data.experience?.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Experience</h2>
              {data.experience.map((exp, i) => (
                <div key={i} className="mb-4 pb-3 border-b border-gray-200">
                  <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                  <p className="text-xs text-teal-600 font-semibold">{exp.company}</p>
                  <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                  {exp.description && <p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
