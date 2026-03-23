import { subDays, subHours, subMinutes } from 'date-fns';

export const PATIENTS = [
  {
    id: 'P-1042',
    name: 'Michael Chen',
    age: 42,
    gender: 'Male',
    condition: 'Acute Chest Pain',
    symptoms: 'Crushing chest pressure, radiating to left arm, shortness of breath, diaphoresis. Elevated ST segment on initial ECG.',
    priority: 'Critical',
    waitTime: '2m',
    status: 'In Queue',
    vitals: {
      hr: 112,
      o2: 91,
      bp: '145/95',
      temp: 98.4,
      trends: [98, 102, 105, 110, 112]
    },
    arrival: subMinutes(new Date(), 2),
    confidence: 94,
    history: ['Hypertension', 'Type 2 Diabetes'],
    aiAnalysis: {
      summary: 'Potential Myocardial Infarction. Immediate intervention required. High troponin risk profile based on presentation and vitals.',
      factors: ['Elevated HR', 'Hypoxia', 'ST Elevation', 'Known Comorbidities'],
      risk: '9.2/10'
    }
  },
  {
    id: 'P-1045',
    name: 'Sarah Rodriguez',
    age: 28,
    gender: 'Female',
    condition: 'Trauma - MVA',
    symptoms: 'Multiple lacerations, suspected blunt force trauma to abdomen, alert but disoriented.',
    priority: 'High',
    waitTime: '5m',
    status: 'In Queue',
    vitals: {
      hr: 98,
      o2: 97,
      bp: '110/70',
      temp: 98.6,
      trends: [95, 96, 97, 98, 98]
    },
    arrival: subMinutes(new Date(), 5),
    confidence: 88,
    history: ['N/A'],
    aiAnalysis: {
      summary: 'Likely stable but high risk of internal hemorrhage. Monitor abdominal distension and Hct/Hgb.',
      factors: ['Mechanism of injury', 'Disorientation', 'HR trending upward'],
      risk: '7.5/10'
    }
  },
  {
    id: 'P-1048',
    name: 'James Wilson',
    age: 65,
    gender: 'Male',
    condition: 'Severe COPD Exacerbation',
    symptoms: 'Productive cough, worsening dyspnea, wheezing, using accessory muscles to breathe.',
    priority: 'High',
    waitTime: '12m',
    status: 'Assigned',
    vitals: {
      hr: 104,
      o2: 88,
      bp: '138/82',
      temp: 100.2,
      trends: [90, 89, 88, 88, 88]
    },
    arrival: subMinutes(new Date(), 12),
    confidence: 91,
    history: ['COPD (Stage III)', 'Smoker'],
    aiAnalysis: {
      summary: 'Severe respiratory distress. Low O2 saturation requires immediate supplemental oxygen and likely nebulizer treatment.',
      factors: ['Hypoxia', 'Tachypnea', 'Known COPD'],
      risk: '8.1/10'
    }
  },
  {
    id: 'P-1050',
    name: 'Emma Thompson',
    age: 34,
    gender: 'Female',
    condition: 'Severe Migraine/Vision Loss',
    symptoms: 'Unilateral headache, aura, temporary loss of peripheral vision in left eye.',
    priority: 'Medium',
    waitTime: '25m',
    status: 'In Queue',
    vitals: {
      hr: 72,
      o2: 99,
      bp: '122/80',
      temp: 98.6,
      trends: [72, 72, 72, 72, 72]
    },
    arrival: subMinutes(new Date(), 25),
    confidence: 75,
    history: ['Chronic Migraines'],
    aiAnalysis: {
      summary: 'Typical migraine presentation but neurological symptoms (vision loss) require rule-out of stroke or other vascular events.',
      factors: ['Neurological symptoms', 'Stable vitals'],
      risk: '4.5/10'
    }
  },
  {
    id: 'P-1052',
    name: 'David Miller',
    age: 12,
    gender: 'Male',
    condition: 'Suspected Appendicitis',
    symptoms: 'Right lower quadrant pain, nausea, low-grade fever.',
    priority: 'Medium',
    waitTime: '40m',
    status: 'In Queue',
    vitals: {
      hr: 88,
      o2: 99,
      bp: '105/65',
      temp: 100.8,
      trends: [88, 88, 88, 88, 88]
    },
    arrival: subMinutes(new Date(), 40),
    confidence: 82,
    history: ['Asthma'],
    aiAnalysis: {
      summary: 'Classic appendicitis presentation. Needs surgical consult and ultrasound.',
      factors: ['Localized pain', 'Fever', 'Pediatric age group'],
      risk: '5.2/10'
    }
  },
  {
    id: 'P-1055',
    name: 'Linda Garcia',
    age: 55,
    gender: 'Female',
    condition: 'Skin Rash/Allergy',
    symptoms: 'Generalized itchy rash, no respiratory distress.',
    priority: 'Low',
    waitTime: '65m',
    status: 'In Queue',
    vitals: {
      hr: 70,
      o2: 98,
      bp: '118/75',
      temp: 98.4,
      trends: [70, 71, 70, 70, 70]
    },
    arrival: subMinutes(new Date(), 65),
    confidence: 96,
    history: ['Seasonal allergies'],
    aiAnalysis: {
      summary: 'Likely allergic reaction. No signs of anaphylaxis currently.',
      factors: ['Stable vitals', 'Localized symptoms'],
      risk: '1.5/10'
    }
  }
];

export const HOSPITAL_DATA = {
  general: {
    totalPatients: 452,
    criticalCases: 8,
    waitingTime: '18m avg',
    activeDoctors: 24,
    icuBeds: { occupied: 18, total: 20 },
    ventilators: { occupied: 12, total: 15 },
    staff: { onDuty: 85, required: 90 }
  },
  comparison: [
    { name: 'City Central', responseTime: '12m', load: '92%', status: 'Critical' },
    { name: 'St. Marys', responseTime: '15m', load: '75%', status: 'Stable' },
    { name: 'Western General', responseTime: '18m', load: '60%', status: 'Stable' },
    { name: 'Memorial Hospital', responseTime: '22m', load: '85%', status: 'Warning' }
  ],
  trends: [
    { day: 'Mon', cardiac: 12, accident: 8, respiratory: 15 },
    { day: 'Tue', cardiac: 15, accident: 12, respiratory: 10 },
    { day: 'Wed', cardiac: 10, accident: 25, respiratory: 8 },
    { day: 'Thu', cardiac: 18, accident: 18, respiratory: 12 },
    { day: 'Fri', cardiac: 22, accident: 30, respiratory: 20 },
    { day: 'Sat', cardiac: 25, accident: 35, respiratory: 22 },
    { day: 'Sun', cardiac: 20, accident: 20, respiratory: 18 }
  ],
  auditLogs: [
    { doctor: 'Dr. House', action: 'Modified Priority (P-1052)', time: subMinutes(new Date(), 5).toISOString() },
    { doctor: 'Dr. Wilson', action: 'Accepted AI Triage (P-1042)', time: subMinutes(new Date(), 15).toISOString() },
    { doctor: 'Admin Sarah', action: 'Adjusted Anonymization Level', time: subHours(new Date(), 1).toISOString() },
    { doctor: 'Dr. Cuddy', action: 'Assigned P-1048 to ICU', time: subHours(new Date(), 2).toISOString() }
  ]
};

export const generateVitalUpdate = (currentVitals) => {
  const fluctuation = (max) => (Math.random() - 0.5) * max;
  
  return {
    ...currentVitals,
    hr: Math.round(currentVitals.hr + fluctuation(4)),
    o2: Math.min(100, Math.max(70, Math.round(currentVitals.o2 + (Math.random() > 0.8 ? fluctuation(2) : 0)))),
    temp: parseFloat((parseFloat(currentVitals.temp) + fluctuation(0.2)).toFixed(1)),
    trends: [...currentVitals.trends.slice(-19), currentVitals.hr]
  };
};
