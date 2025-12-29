export default function Template16Creative({ data, continentRules }) {
  return (
    <div className="bg-gradient-to-b from-slate-50 to-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="col-span-2">
            <h1 className="text-4xl font-black text-slate-900 leading-tight">{data.personal?.fullName}</h1>
            <p className="text-sm text-slate-600 mt-2">Creative Professional</p>
          </div>
          <div className="bg-slate-900 text-white p-4 rounded-lg flex flex-col justify-center">
            <p className="text-xs font-bold mb-1">Contact</p>
            {data.personal?.email && <p className="text-xs text-slate-300 truncate">{data.personal.email}</p>}
            {data.personal?.phone && <p className="text-xs text-slate-300">{data.personal.phone}</p>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-8 p-4 bg-white border-l-4 border-orange-500 rounded">
            <p className="text-xs text-slate-700 leading-relaxed italic">"{data.summary}"</p>
          </div>
        )}

        <div className="space-y-6">
          {data.experience?.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                EXPERIENCE
              </h2>
              {data.experience.map((exp, i) => (
                <div key={i} className="mb-4 pl-4 border-l-2 border-slate-200">
                  <p className="font-bold text-slate-900 text-xs">{exp.title}</p>
                  <p className="text-xs text-orange-600 font-semibold">{exp.company}</p>
                  <p className="text-xs text-slate-600">{exp.startDate} – {exp.endDate}</p>
                  {exp.description && <p className="text-xs text-slate-700 mt-1 whitespace-pre-line">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}

          {data.education?.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                EDUCATION
              </h2>
              {data.education.map((edu, i) => (
                <div key={i} className="text-xs mb-2 pl-4">
                  <p className="font-bold text-slate-900">{edu.degree}</p>
                  <p className="text-slate-700">{edu.school} • {edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {data.skills && (
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-2 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                SKILLS
              </h2>
              <p className="text-xs text-slate-700 pl-4">{data.skills}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
