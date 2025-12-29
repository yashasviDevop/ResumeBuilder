export const southAmericaConfig = {
  continent: 'South America',
  resumeTypes: [
    {
      id: 'reverse-chronological',
      name: 'Reverse-Chronological',
      description: 'Standard format across South American countries',
      recommended: true,
      icon: '🌎'
    },
    {
      id: 'hybrid',
      name: 'Hybrid',
      description: 'Modern format combining skills and experience',
      recommended: false,
      icon: '⚡'
    }
  ],
  rules: {
    photoAllowed: true,
    photoRecommended: true,
    personalDetailsRequired: ['dateOfBirth', 'nationality'],
    maxPages: 3,
    atsOptimized: true,
    formatFlexibility: 'high',
    colorAllowed: true,
    professionalPhotoRequired: false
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
    'Photo commonly included',
    'Language skills important (Spanish/Portuguese/English)',
    'Flexible formatting',
    '2-3 pages acceptable'
  ]
};
