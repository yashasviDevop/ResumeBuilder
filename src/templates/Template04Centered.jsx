export default function Template04Centered({ data, continentRules }) {
  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 pb-4 border-b-4 border-gray-200">
          <h1 className="text-3xl font-black text-gray-900">{data.personal?.fullName}</h1>
          <div className="flex justify-center gap-2 mt-2 text-xs text-gray-700 font-medium">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span>│</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span>│</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        <div className="space-y-5">
          {data.summary && (
            <section>
              <h2 className="text-center text-xs font-black text-gray-900 uppercase tracking-widest mb-2">Overview</h2>
              <p className="text-xs text-gray-700 text-center leading-relaxed">{data.summary}</p>
            </section>
          )}

          {data.experience?.length > 0 && (
            <section>
              <h2 className="text-center text-xs font-black text-gray-900 uppercase tracking-widest mb-3">Experience</h2>
              {data.experience.map((exp, i) => (
                <div key={i} className="mb-3 text-center">
                  <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                  <p className="text-xs text-gray-700">{exp.company}</p>
                  <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                  {exp.description && <p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>}
                </div>
              ))}
            </section>
          )}

          {data.education?.length > 0 && (
            <section>
              <h2 className="text-center text-xs font-black text-gray-900 uppercase tracking-widest mb-3">Education</h2>
              {data.education.map((edu, i) => (
                <div key={i} className="text-center mb-2">
                  <p className="font-bold text-gray-900 text-xs">{edu.degree}</p>
                  <p className="text-xs text-gray-700">{edu.school} • {edu.year}</p>
                </div>
              ))}
            </section>
          )}

          {data.skills && (
            <section>
              <h2 className="text-center text-xs font-black text-gray-900 uppercase tracking-widest mb-2">Competencies</h2>
              <p className="text-xs text-gray-700 text-center">{data.skills}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
