export const oceaniaConfig = {
  continent: 'Oceania',
  resumeTypes: [
    {
      id: 'reverse-chronological',
      name: 'Reverse-Chronological',
      description: 'Most common format in Australia and New Zealand',
      recommended: true,
      icon: '🇦🇺'
    },
    {
      id: 'hybrid',
      name: 'Hybrid',
      description: 'Skills and experience combined - popular for mid-career professionals',
      recommended: false,
      icon: '⚡'
    }
  ],
  rules: {
    photoAllowed: false,
    photoRecommended: false,
    personalDetailsRequired: [],
    personalDetailsExcluded: ['dateOfBirth', 'photo', 'age', 'gender'],
    maxPages: 3,
    atsOptimized: true,
    formatFlexibility: 'medium',
    colorAllowed: true,
    professionalPhotoRequired: false
  },
  typography: {
    headingFont: 'Inter',
    bodyFont: 'Inter',
    fontSize: {
      name: '24px',
      heading: '15px',
      body: '11px'
    }
  },
  layoutPreferences: {
    photoPosition: null,
    sectionOrder: ['personal', 'summary', 'experience', 'education', 'skills', 'achievements', 'certifications'],
    spacing: 'comfortable'
  },
  culturalNotes: [
    'No photos recommended',
    'Achievement-focused content',
    '2-3 pages acceptable',
    'Targeted resume approach',
    'Strong emphasis on results and metrics'
  ]
};
