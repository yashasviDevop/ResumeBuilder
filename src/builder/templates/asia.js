export const asiaConfig = {
  continent: 'Asia',
  resumeTypes: [
    {
      id: 'reverse-chronological',
      name: 'Reverse-Chronological',
      description: 'Most popular format in Asia - lists experience from newest to oldest',
      recommended: true,
      icon: '📊'
    },
    {
      id: 'functional',
      name: 'Functional',
      description: 'Skills-based format, great for career changers',
      recommended: false,
      icon: '🎯'
    },
    {
      id: 'hybrid',
      name: 'Hybrid',
      description: 'Combines skills and chronological experience',
      recommended: false,
      icon: '⚡'
    }
  ],
  rules: {
    photoAllowed: true,
    photoRecommended: true,
    personalDetailsRequired: ['dateOfBirth', 'nationality', 'maritalStatus'],
    maxPages: 3,
    atsOptimized: true,
    formatFlexibility: 'high',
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
    'Photo highly recommended',
    'Personal details expected',
    'Flexible formatting accepted',
    '2-3 pages is common'
  ]
};
