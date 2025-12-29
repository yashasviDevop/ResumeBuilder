export const northAmericaConfig = {
  continent: 'North America',
  resumeTypes: [
    {
      id: 'reverse-chronological',
      name: 'Reverse-Chronological',
      description: 'Industry standard in USA & Canada - required by 95% of employers',
      recommended: true,
      icon: '🇺🇸'
    },
    {
      id: 'hybrid',
      name: 'Hybrid',
      description: 'Acceptable alternative combining skills and experience',
      recommended: false,
      icon: '⚡'
    }
  ],
  rules: {
    photoAllowed: false,
    photoRecommended: false,
    personalDetailsRequired: [],
    personalDetailsExcluded: ['dateOfBirth', 'nationality', 'maritalStatus', 'photo', 'age', 'gender'],
    maxPages: 2,
    atsOptimized: true,
    atsCritical: true,
    formatFlexibility: 'low',
    colorAllowed: false,
    professionalPhotoRequired: false
  },
  typography: {
    headingFont: 'Inter',
    bodyFont: 'Inter',
    fontSize: {
      name: '22px',
      heading: '14px',
      body: '11px'
    }
  },
  layoutPreferences: {
    photoPosition: null,
    sectionOrder: ['personal', 'summary', 'experience', 'education', 'skills', 'certifications'],
    spacing: 'compact'
  },
  culturalNotes: [
    'NO photos - illegal to request in hiring',
    'NO personal details (age, marital status)',
    '1-2 pages maximum strictly enforced',
    'ATS compatibility is critical',
    'Simple, clean formatting only',
    'Achievement-focused bullet points'
  ]
};
