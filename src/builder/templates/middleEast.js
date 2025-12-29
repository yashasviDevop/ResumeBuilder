export const middleEastConfig = {
  continent: 'Middle East',
  resumeTypes: [
    {
      id: 'reverse-chronological',
      name: 'Reverse-Chronological',
      description: 'Standard professional format in Gulf and Middle Eastern countries',
      recommended: true,
      icon: '🌍'
    },
    {
      id: 'hybrid',
      name: 'Hybrid',
      description: 'Popular format combining skills and experience',
      recommended: false,
      icon: '⚡'
    },
    {
      id: 'functional',
      name: 'Functional',
      description: 'Skills-focused format for certain sectors',
      recommended: false,
      icon: '🎯'
    }
  ],
  rules: {
    photoAllowed: true,
    photoRecommended: true,
    personalDetailsRequired: ['dateOfBirth', 'nationality', 'maritalStatus', 'visa'],
    maxPages: 3,
    atsOptimized: true,
    formatFlexibility: 'medium',
    colorAllowed: true,
    professionalPhotoRequired: true
  },
  typography: {
    headingFont: 'Inter',
    bodyFont: 'Inter',
    fontSize: {
      name: '24px',
      heading: '16px',
      body: '11px'
    }
  },
  layoutPreferences: {
    photoPosition: 'top-right',
    sectionOrder: ['personal', 'summary', 'experience', 'education', 'skills', 'languages', 'certifications'],
    spacing: 'comfortable'
  },
  culturalNotes: [
    'Photo often required',
    'Comprehensive personal details expected',
    'Visa/work permit status important',
    '2-3 pages common',
    'Nationality and languages critical'
  ]
};
