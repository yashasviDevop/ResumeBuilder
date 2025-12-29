export const africaConfig = {
  continent: 'Africa',
  resumeTypes: [
    {
      id: 'reverse-chronological',
      name: 'Reverse-Chronological',
      description: 'Most widely used format across African countries',
      recommended: true,
      icon: '🌍'
    },
    {
      id: 'functional',
      name: 'Functional',
      description: 'Skills-based format, popular for NGO and entry-level positions',
      recommended: false,
      icon: '🎯'
    }
  ],
  rules: {
    photoAllowed: true,
    photoRecommended: false,
    personalDetailsRequired: ['nationality'],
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
    sectionOrder: ['personal', 'summary', 'experience', 'education', 'skills', 'languages', 'volunteer'],
    spacing: 'comfortable'
  },
  culturalNotes: [
    'Simple and clean formatting preferred',
    'Language skills important',
    'Volunteer experience valued',
    'NGO sector has specific preferences'
  ]
};
