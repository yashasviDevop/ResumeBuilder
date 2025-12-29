export default function Template13Infographic({ data, continentRules }) {
  return (
    <div className="bg-white p-8 w-full" style={{ minHeight: '11in' }}>
      <div className="max-w-3xl mx-auto">
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="col-span-3">
            <h1 className="text-3xl font-black text-gray-900">{data.personal?.fullName}</h1>
          </div>
          <div className="bg-blue-600 text-white p-4 rounded-lg flex items-center justify-center text-xs font-bold text-center">
            {continentRules?.continent || 'Global'}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-8">
          {data.personal?.email && (
            <div className="bg-gray-100 p-2 rounded text-center">
              <p className="text-xs font-bold text-gray-900">Email</p>
              <p className="text-xs text-gray-700">{data.personal.email}</p>
            </div>
          )}
          {data.personal?.phone && (
            <div className="bg-gray-100 p-2 rounded text-center">
              <p className="text-xs font-bold text-gray-900">Phone</p>
              <p className="text-xs text-gray-700">{data.personal.phone}</p>
            </div>
          )}
          {data.personal?.location && (
            <div className="bg-gray-100 p-2 rounded text-center">
              <p className="text-xs font-bold text-gray-900">Location</p>
              <p className="text-xs text-gray-700">{data.personal.location}</p>
            </div>
          )}
        </div>

        {data.summary && (
          <div className="bg-blue-50 p-4 rounded-lg mb-6 border-l-4 border-blue-600">
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-6">
          <div>
            {data.experience?.length > 0 && (
              <div>
                <h2 className="text-sm font-black text-gray-900 mb-3">Experience</h2>
                {data.experience.map((exp, i) => (
                  <div key={i} className="mb-3 pb-3 border-b border-gray-200">
                    <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                    <p className="text-xs text-gray-700">{exp.company}</p>
                    <p className="text-xs text-gray-600">{exp.startDate}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {data.education?.length > 0 && (
              <div>
                <h2 className="text-sm font-black text-gray-900 mb-3">Education</h2>
                {data.education.map((edu, i) => (
                  <div key={i} className="mb-3 pb-3 border-b border-gray-200">
                    <p className="font-bold text-gray-900 text-xs">{edu.degree}</p>
                    <p className="text-xs text-gray-700">{edu.school}</p>
                    <p className="text-xs text-gray-600">{edu.year}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {data.skills && (
          <div className="mt-6 pt-6 border-t-2 border-gray-300">
            <h2 className="text-sm font-black text-gray-900 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.split(',').map((skill, i) => (
                <span key={i} className="bg-gray-200 text-gray-900 px-2 py-1 rounded text-xs font-medium">
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
