export default function Template19Minimalist({ data, continentRules }) {
  return (
    <div className="bg-white p-10 w-full" style={{ minHeight: '11in', fontFamily: 'Arial, sans-serif' }}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 pb-8 border-b-2 border-gray-900">
          <h1 className="text-2xl font-light tracking-widest text-gray-900 mb-2">{data.personal?.fullName}</h1>
          <div className="text-xs text-gray-700 space-x-4">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-8">
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        <div className="space-y-8">
          {data.experience?.length > 0 && (
            <div>
              <p className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">Experience</p>
              {data.experience.map((exp, i) => (
                <div key={i} className="mb-5">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-semibold text-gray-900">{exp.title}</span>
                    <span className="text-xs text-gray-600">{exp.startDate}–{exp.endDate}</span>
                  </div>
                  <p className="text-xs text-gray-700 font-semibold">{exp.company}</p>
                  {exp.description && <p className="text-xs text-gray-700 mt-1 leading-relaxed whitespace-pre-line">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}

          {data.education?.length > 0 && (
            <div>
              <p className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">Education</p>
              {data.education.map((edu, i) => (
                <div key={i} className="mb-3">
                  <p className="text-xs font-semibold text-gray-900">{edu.degree}</p>
                  <p className="text-xs text-gray-700">{edu.school} • {edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {data.skills && (
            <div>
              <p className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-2">Skills</p>
              <p className="text-xs text-gray-700 leading-relaxed">{data.skills}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
