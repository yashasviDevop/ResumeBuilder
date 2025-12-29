export const europeConfig = {
  continent: 'Europe',
  resumeTypes: [
    {
      id: 'reverse-chronological',
      name: 'Reverse-Chronological',
      description: 'Standard professional format across European countries',
      recommended: true,
      icon: '🇪🇺'
    },
    {
      id: 'europass',
      name: 'Europass CV',
      description: 'Standardized European format - recognized across all EU countries',
      recommended: true,
      icon: '📋'
    },
    {
      id: 'hybrid',
      name: 'Hybrid',
      description: 'Modern format combining skills and experience',
      recommended: false,
      icon: '⚡'
    },
    {
      id: 'academic',
      name: 'Academic CV',
      description: 'For research, teaching, and academic positions',
      recommended: false,
      icon: '🎓'
    }
  ],
  rules: {
    photoAllowed: true,
    photoRecommended: true,
    personalDetailsRequired: ['dateOfBirth', 'nationality'],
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
      name: '22px',
      heading: '15px',
      body: '11px'
    }
  },
  layoutPreferences: {
    photoPosition: 'top-left',
    sectionOrder: ['personal', 'summary', 'experience', 'education', 'skills', 'languages', 'certifications'],
    spacing: 'structured'
  },
  culturalNotes: [
    'Photo often expected',
    'Formal and structured presentation',
    'Language skills very important',
    'Europass format widely recognized',
    'Academic CVs can be longer'
  ]
};
