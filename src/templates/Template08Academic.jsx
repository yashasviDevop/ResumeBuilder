export default function Template08Academic({ data, continentRules }) {
  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-4xl mx-auto border border-gray-300 p-6">
        <div className="text-center mb-6 border-b-2 border-gray-300 pb-4">
          <h1 className="text-2xl font-bold text-gray-900">{data.personal?.fullName}</h1>
          <div className="text-xs text-gray-700 mt-2">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span> | {data.personal.phone}</span>}
            {data.personal?.location && <span> | {data.personal.location}</span>}
          </div>
        </div>

        <div className="space-y-4">
          {data.summary && (
            <div>
              <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-1 mb-2">Academic Profile</h2>
              <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
            </div>
          )}

          {data.education?.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-1 mb-2">Academic Background</h2>
              {data.education.map((edu, i) => (
                <div key={i} className="mb-3 text-xs">
                  <p className="font-bold text-gray-900">{edu.degree}</p>
                  <p className="text-gray-700">{edu.school}</p>
                  <p className="text-gray-600">{edu.location} • {edu.year}</p>
                  {edu.thesis && <p className="text-gray-700 italic mt-1">Thesis: {edu.thesis}</p>}
                  {edu.advisor && <p className="text-gray-600">Advisor: {edu.advisor}</p>}
                </div>
              ))}
            </div>
          )}

          {data.research?.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-1 mb-2">Research Experience</h2>
              {data.research.map((res, i) => (
                <div key={i} className="mb-3 text-xs">
                  <p className="font-bold text-gray-900">{res.position}</p>
                  <p className="text-gray-700">{res.institution}</p>
                  <p className="text-gray-600">{res.startDate} – {res.endDate}</p>
                  {res.description && <p className="text-gray-700 mt-1">{res.description}</p>}
                </div>
              ))}
            </div>
          )}

          {data.publications?.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-1 mb-2">Publications</h2>
              {data.publications.map((pub, i) => (
                <p key={i} className="text-xs text-gray-700 mb-2">{pub.citation}</p>
              ))}
            </div>
          )}

          {data.teaching?.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-1 mb-2">Teaching Experience</h2>
              {data.teaching.map((teach, i) => (
                <div key={i} className="text-xs mb-2">
                  <p className="font-bold text-gray-900">{teach.course}</p>
                  <p className="text-gray-700">{teach.institution} • {teach.period}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
