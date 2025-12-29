export default function Template17Photo({ data, continentRules }) {
  const showPhoto = continentRules?.photoAllowed && data.personal?.photo;

  return (
    <div className="bg-white w-full flex" style={{ minHeight: '11in' }}>
      {showPhoto && (
        <div className="w-1/4 bg-gray-100 flex flex-col items-center justify-start p-6">
          <div className="w-32 h-40 bg-gray-300 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
            {data.personal?.photo ? (
              <img src={data.personal.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-600 text-xs">Photo</span>
            )}
          </div>
          {data.skills && (
            <div className="w-full">
              <h3 className="text-xs font-bold text-gray-900 mb-2">Skills</h3>
              <p className="text-xs text-gray-700 leading-relaxed">{data.skills}</p>
            </div>
          )}
        </div>
      )}

      <div className={`${showPhoto ? 'w-3/4' : 'w-full'} p-6`}>
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">{data.personal?.fullName}</h1>
          <div className="flex gap-3 text-xs text-gray-600">
            {data.personal?.email && <span>{data.personal.email}</span>}
            {data.personal?.phone && <span>•</span>}
            {data.personal?.phone && <span>{data.personal.phone}</span>}
            {data.personal?.location && <span>•</span>}
            {data.personal?.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-6 pb-6 border-b-2 border-gray-300">
            <h2 className="text-xs font-bold text-gray-900 uppercase mb-2">Profile</h2>
            <p className="text-xs text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.experience?.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold text-gray-900 uppercase mb-3">Experience</h2>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-3 pb-3 border-b border-gray-200">
                <p className="font-bold text-gray-900 text-xs">{exp.title}</p>
                <p className="text-xs text-gray-700 font-medium">{exp.company}</p>
                <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                {exp.description && <p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {data.education?.length > 0 && (
          <div>
            <h2 className="text-xs font-bold text-gray-900 uppercase mb-2">Education</h2>
            {data.education.map((edu, i) => (
              <div key={i} className="text-xs mb-2">
                <p className="font-bold text-gray-900">{edu.degree}</p>
                <p className="text-gray-700">{edu.school} • {edu.year}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
