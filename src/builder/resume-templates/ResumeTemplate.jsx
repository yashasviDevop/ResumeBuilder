export default function ResumeTemplate({ data, template, resumeType }) {
  const { colorScheme, headerStyle } = template;

  const renderPersonalInfo = () => {
    if (resumeType === 'europass') {
      return (
        <div className={`mb-6 ${headerStyle === 'centered' ? 'text-center' : ''}`}>
          <h1 className="text-3xl font-bold mb-2" style={{ color: colorScheme.primary }}>
            {data.personal?.firstName} {data.personal?.lastName}
          </h1>
          <div className="text-sm space-y-1" style={{ color: colorScheme.secondary }}>
            {data.personal?.address && <p>{data.personal.address}</p>}
            {data.personal?.phone && <p>{data.personal.phone}</p>}
            {data.personal?.email && <p>{data.personal.email}</p>}
            {data.personal?.nationality && <p>Nationality: {data.personal.nationality}</p>}
            {data.personal?.dateOfBirth && <p>Date of Birth: {data.personal.dateOfBirth}</p>}
          </div>
        </div>
      );
    }

    return (
      <div className={`mb-6 ${headerStyle === 'centered' ? 'text-center' : ''}`}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: colorScheme.primary }}>
          {data.personal?.fullName || 'Your Name'}
        </h1>
        <div className={`text-sm space-y-1 ${headerStyle === 'centered' ? '' : 'flex flex-wrap gap-4'}`} style={{ color: colorScheme.secondary }}>
          {data.personal?.email && <span>{data.personal.email}</span>}
          {data.personal?.phone && <span>{data.personal.phone}</span>}
          {data.personal?.location && <span>{data.personal.location}</span>}
          {data.personal?.linkedin && <span>{data.personal.linkedin}</span>}
        </div>
      </div>
    );
  };

  const renderSection = (title, content) => {
    if (!content) return null;
    return (
      <div className="mb-5">
        <h2 className="text-xl font-bold mb-3 pb-1 border-b-2" style={{ color: colorScheme.primary, borderColor: colorScheme.primary }}>
          {title}
        </h2>
        {content}
      </div>
    );
  };

  const renderExperience = () => {
    if (!data.experience || data.experience.length === 0) return null;
    return data.experience.map((exp, index) => (
      <div key={index} className="mb-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-base" style={{ color: colorScheme.text }}>{exp.title}</h3>
          <span className="text-sm" style={{ color: colorScheme.secondary }}>
            {exp.startDate} - {exp.endDate}
          </span>
        </div>
        <div className="font-medium text-sm mb-1" style={{ color: colorScheme.secondary }}>{exp.company}</div>
        {exp.location && <div className="text-sm mb-2" style={{ color: colorScheme.secondary }}>{exp.location}</div>}
        {exp.description && (
          <div className="text-sm whitespace-pre-line" style={{ color: colorScheme.text }}>
            {exp.description}
          </div>
        )}
      </div>
    ));
  };

  const renderEducation = () => {
    if (!data.education || data.education.length === 0) return null;
    return data.education.map((edu, index) => (
      <div key={index} className="mb-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-base" style={{ color: colorScheme.text }}>{edu.degree}</h3>
          <span className="text-sm" style={{ color: colorScheme.secondary }}>
            {edu.year || `${edu.startDate} - ${edu.endDate}`}
          </span>
        </div>
        <div className="font-medium text-sm" style={{ color: colorScheme.secondary }}>{edu.school}</div>
        {edu.location && <div className="text-sm" style={{ color: colorScheme.secondary }}>{edu.location}</div>}
        {edu.thesis && <div className="text-sm mt-1" style={{ color: colorScheme.text }}>Thesis: {edu.thesis}</div>}
        {edu.advisor && <div className="text-sm" style={{ color: colorScheme.text }}>Advisor: {edu.advisor}</div>}
      </div>
    ));
  };

  const renderSkillCategories = () => {
    if (!data.skillCategories || data.skillCategories.length === 0) return null;
    return data.skillCategories.map((category, index) => (
      <div key={index} className="mb-4">
        <h3 className="font-bold text-base mb-2" style={{ color: colorScheme.text }}>{category.name}</h3>
        {category.achievements && (
          <div className="text-sm whitespace-pre-line" style={{ color: colorScheme.text }}>
            {category.achievements}
          </div>
        )}
      </div>
    ));
  };

  const renderWorkHistory = () => {
    if (!data.workHistory || data.workHistory.length === 0) return null;
    return data.workHistory.map((work, index) => (
      <div key={index} className="mb-2 text-sm">
        <span className="font-semibold" style={{ color: colorScheme.text }}>{work.title}</span>
        {' - '}
        <span style={{ color: colorScheme.secondary }}>{work.company}</span>
        {work.years && <span style={{ color: colorScheme.secondary }}> ({work.years})</span>}
      </div>
    ));
  };

  const renderResearch = () => {
    if (!data.research || data.research.length === 0) return null;
    return data.research.map((res, index) => (
      <div key={index} className="mb-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-base" style={{ color: colorScheme.text }}>{res.position}</h3>
          <span className="text-sm" style={{ color: colorScheme.secondary }}>
            {res.startDate} - {res.endDate}
          </span>
        </div>
        <div className="font-medium text-sm mb-2" style={{ color: colorScheme.secondary }}>{res.institution}</div>
        {res.description && (
          <div className="text-sm whitespace-pre-line" style={{ color: colorScheme.text }}>
            {res.description}
          </div>
        )}
      </div>
    ));
  };

  const renderPublications = () => {
    if (!data.publications || data.publications.length === 0) return null;
    return data.publications.map((pub, index) => (
      <div key={index} className="mb-2 text-sm" style={{ color: colorScheme.text }}>
        {pub.citation}
      </div>
    ));
  };

  const renderTeaching = () => {
    if (!data.teaching || data.teaching.length === 0) return null;
    return data.teaching.map((teach, index) => (
      <div key={index} className="mb-2">
        <div className="font-semibold text-sm" style={{ color: colorScheme.text }}>{teach.course}</div>
        <div className="text-sm" style={{ color: colorScheme.secondary }}>
          {teach.institution} - {teach.period}
        </div>
      </div>
    ));
  };

  return (
    <div className="bg-white p-8 shadow-lg" style={{ fontFamily: template.fontFamily, minHeight: '11in', width: '8.5in' }}>
      {renderPersonalInfo()}

      {data.summary && renderSection('Professional Summary',
        <p className="text-sm whitespace-pre-line" style={{ color: colorScheme.text }}>{data.summary}</p>
      )}

      {resumeType === 'functional' && (
        <>
          {renderSection('Core Competencies', renderSkillCategories())}
          {renderSection('Work History', renderWorkHistory())}
        </>
      )}

      {resumeType === 'academic' && (
        <>
          {renderSection('Education', renderEducation())}
          {renderSection('Research Experience', renderResearch())}
          {renderSection('Publications', renderPublications())}
          {renderSection('Teaching Experience', renderTeaching())}
        </>
      )}

      {(resumeType === 'reverse-chronological' || resumeType === 'hybrid' || resumeType === 'europass') && (
        <>
          {data.skills && resumeType === 'hybrid' && renderSection('Key Skills',
            <div className="text-sm" style={{ color: colorScheme.text }}>{data.skills}</div>
          )}
          {renderSection(resumeType === 'europass' ? 'Work Experience' : 'Professional Experience', renderExperience())}
          {renderSection(resumeType === 'europass' ? 'Education and Training' : 'Education', renderEducation())}
          {data.skills && resumeType !== 'hybrid' && renderSection('Skills',
            <div className="text-sm" style={{ color: colorScheme.text }}>{data.skills}</div>
          )}
          {(data.motherTongue || data.languages) && renderSection('Languages',
            <div className="text-sm" style={{ color: colorScheme.text }}>
              {data.motherTongue && <p>Mother Tongue: {data.motherTongue}</p>}
              {data.languages && <p className="whitespace-pre-line mt-2">{data.languages}</p>}
            </div>
          )}
          {data.digitalSkills && renderSection('Digital Skills',
            <p className="text-sm whitespace-pre-line" style={{ color: colorScheme.text }}>{data.digitalSkills}</p>
          )}
        </>
      )}
    </div>
  );
}
