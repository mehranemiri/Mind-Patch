export const patients = [
  {
    id: 'boy10',
    label: '10 year-old boy',
    age: 10,
    gender: 'male',
    emoji: '👦',
    skinTone: '#FDBCB4',
    hairColor: '#5C3A1E',
  },
  {
    id: 'girl8',
    label: '8 year-old girl',
    age: 8,
    gender: 'female',
    emoji: '👧',
    skinTone: '#FDBCB4',
    hairColor: '#2C1810',
  },
  {
    id: 'woman25',
    label: '25 year-old woman',
    age: 25,
    gender: 'female',
    emoji: '👩',
    skinTone: '#F5C5A3',
    hairColor: '#2C1810',
  },
  {
    id: 'woman47',
    label: '47 year-old woman',
    age: 47,
    gender: 'female',
    emoji: '🧑',
    skinTone: '#C68642',
    hairColor: '#4A2C00',
  },
  {
    id: 'man55',
    label: '55 year-old man',
    age: 55,
    gender: 'male',
    emoji: '🧔',
    skinTone: '#D2946B',
    hairColor: '#808080',
  },
  {
    id: 'woman65',
    label: '65 year-old woman',
    age: 65,
    gender: 'female',
    emoji: '👵',
    skinTone: '#FDBCB4',
    hairColor: '#D3D3D3',
  },
  {
    id: 'man78',
    label: '78 year-old man',
    age: 78,
    gender: 'male',
    emoji: '👴',
    skinTone: '#C68642',
    hairColor: '#C0C0C0',
  },
];

export const conditions = [
  {
    id: 'cad',
    label: 'CAD',
    fullName: 'Coronary Artery Disease',
    icon: 'heart',
    color: '#E05C5C',
    description: 'Narrowing of coronary arteries reducing blood flow to the heart.',
  },
  {
    id: 'copd',
    label: 'COPD',
    fullName: 'Chronic Obstructive Pulmonary Disease',
    icon: 'lungs',
    color: '#E07B5C',
    description: 'Progressive lung disease causing airflow obstruction.',
  },
  {
    id: 'asthma',
    label: 'Asthma',
    fullName: 'Acute Asthma Attack',
    icon: 'asthma',
    color: '#5CA8E0',
    description: 'Acute airway inflammation and bronchospasm.',
  },
  {
    id: 'sepsis',
    label: 'Sepsis',
    fullName: 'Septic Shock',
    icon: 'sepsis',
    color: '#E0C45C',
    description: 'Life-threatening response to infection causing organ dysfunction.',
  },
  {
    id: 'htn',
    label: 'Hypertension',
    fullName: 'Hypertensive Crisis',
    icon: 'bloodpressure',
    color: '#C45CE0',
    description: 'Severely elevated blood pressure requiring immediate management.',
  },
  {
    id: 'stroke',
    label: 'Stroke',
    fullName: 'Ischemic Stroke',
    icon: 'brain',
    color: '#5CE0D4',
    description: 'Blocked blood supply to part of the brain.',
  },
  {
    id: 'chf',
    label: 'Heart Failure',
    fullName: 'Congestive Heart Failure',
    icon: 'heartfailure',
    color: '#E05C8A',
    description: 'Heart unable to pump sufficient blood to meet body demands.',
  },
  {
    id: 'pneumonia',
    label: 'Pneumonia',
    fullName: 'Community-Acquired Pneumonia',
    icon: 'pneumonia',
    color: '#8AE05C',
    description: 'Lung infection causing fluid accumulation in air sacs.',
  },
];

export const monitorParams = [
  {
    id: 'spo2',
    label: 'SpO₂ Alarm',
    fullName: 'Oxygen Saturation Threshold',
    icon: 'spo2',
    color: '#5CE0A0',
    description: 'Configure pulse oximetry alarm thresholds',
    tip: 'Set the low alarm threshold. COPD patients tolerate 88-92%; most others need >94%.',
  },
  {
    id: 'hr',
    label: 'HR Limits',
    fullName: 'Heart Rate Alarm Limits',
    icon: 'ecg',
    color: '#E05C5C',
    description: 'Set heart rate high and low alarm limits',
    tip: 'Adjust for age. Pediatric HR ranges differ significantly from adults. Normal adult: 60-100 bpm.',
  },
  {
    id: 'bp',
    label: 'BP Alerts',
    fullName: 'Blood Pressure Alert Range',
    icon: 'bp_monitor',
    color: '#C45CE0',
    description: 'Configure systolic/diastolic alarm boundaries',
    tip: 'Set MAP target. Sepsis: MAP >65 mmHg. Stroke: permissive hypertension (SBP 140-180). HTN crisis: controlled reduction.',
  },
  {
    id: 'rr',
    label: 'RR Monitor',
    fullName: 'Respiratory Rate Alarm',
    icon: 'rr',
    color: '#5CA8E0',
    description: 'Set respiratory rate threshold alerts',
    tip: 'Pediatric RR differs from adults. Set alarm for bradypnea and tachypnea. Normal adult: 12-20 breaths/min.',
  },
  {
    id: 'temp',
    label: 'Temp Alert',
    fullName: 'Temperature Threshold',
    icon: 'thermometer',
    color: '#E0C45C',
    description: 'Configure temperature high/low alarm',
    tip: 'Fever in sepsis: alert >38.3°C. Hypothermia: alert <36°C. Pediatric normal: 36.5-37.5°C.',
  },
  {
    id: 'etco2',
    label: 'EtCO₂ Range',
    fullName: 'End-Tidal CO₂ Monitoring',
    icon: 'capnography',
    color: '#E07B5C',
    description: 'Set capnography waveform alarm range',
    tip: 'Normal EtCO₂: 35-45 mmHg. COPD patients may have chronically elevated baseline. Intubated patients: verify placement.',
  },
];

// Context-aware recommendations based on patient + condition combination
export function getMonitorRecommendations(patient, condition, monitorParam) {
  const base = {
    spo2: { normal: '>94%', note: 'Standard SpO₂ target for most patients' },
    hr: { normal: patient.age < 12 ? '60-140 bpm' : patient.age > 60 ? '55-100 bpm' : '60-100 bpm', note: 'Age-adjusted HR range' },
    bp: { normal: 'SBP 90-140 / DBP 60-90 mmHg', note: 'Standard BP alert range' },
    rr: { normal: patient.age < 12 ? '15-30 breaths/min' : '12-20 breaths/min', note: 'Age-adjusted RR' },
    temp: { normal: '36.0-38.3°C', note: 'Standard temperature range' },
    etco2: { normal: '35-45 mmHg', note: 'Normal capnography range' },
  };

  const overrides = {
    cad: {
      hr: { setting: '55-80 bpm', priority: 'HIGH', note: 'Avoid tachycardia — increases O₂ demand on ischemic myocardium' },
      spo2: { setting: '>95%', priority: 'HIGH', note: 'Maximize O₂ delivery to ischemic tissue' },
      bp: { setting: 'SBP <140 / MAP >60 mmHg', priority: 'HIGH', note: 'Maintain perfusion pressure while reducing afterload' },
    },
    copd: {
      spo2: { setting: '88-92%', priority: 'CRITICAL', note: '⚠️ Do NOT target >94% — risk of hypercapnic respiratory failure (loss of hypoxic drive)' },
      rr: { setting: 'Low alert: <10; High alert: >30 breaths/min', priority: 'HIGH', note: 'Monitor closely for respiratory fatigue' },
      etco2: { setting: 'Baseline may be elevated (45-55 mmHg)', priority: 'MEDIUM', note: 'Establish patient\'s personal baseline EtCO₂ before setting alarms' },
    },
    asthma: {
      spo2: { setting: '>94%', priority: 'HIGH', note: 'Titrate supplemental O₂ to maintain saturation' },
      rr: { setting: 'Low alert: <12; High alert: >30 breaths/min', priority: 'HIGH', note: 'Tachypnea indicates worsening bronchospasm' },
      etco2: { setting: 'Low EtCO₂ (<35) may indicate hyperventilation; rising EtCO₂ signals fatigue', priority: 'HIGH', note: 'Rising EtCO₂ in asthma = impending respiratory failure' },
    },
    sepsis: {
      bp: { setting: 'MAP alert: <65 mmHg (critical!)', priority: 'CRITICAL', note: 'MAP <65 = inadequate organ perfusion. Target MAP ≥65 mmHg with fluid resuscitation + vasopressors' },
      hr: { setting: 'High alert: >120 bpm', priority: 'HIGH', note: 'Tachycardia is expected; alert for extreme values indicating deterioration' },
      temp: { setting: 'Alert >38.3°C (fever) or <36°C (hypothermia)', priority: 'HIGH', note: 'Both fever AND hypothermia can occur in sepsis' },
      spo2: { setting: '>94%', priority: 'HIGH', note: 'Maintain oxygenation; early intubation if worsening' },
    },
    htn: {
      bp: { setting: 'Target controlled reduction: no >25% decrease in first hour', priority: 'CRITICAL', note: '⚠️ Rapid BP drop can cause ischemic events. Use IV labetalol/nicardipine with tight monitoring' },
      hr: { setting: '60-80 bpm', priority: 'MEDIUM', note: 'Control HR to reduce cardiac workload' },
    },
    stroke: {
      bp: { setting: 'Permissive HTN: SBP 140-180 mmHg (no tPA) or <185/110 (with tPA)', priority: 'CRITICAL', note: '⚠️ Do NOT aggressively lower BP — penumbra tissue depends on collateral flow' },
      spo2: { setting: '>94%', priority: 'HIGH', note: 'Hypoxia worsens ischemic penumbra; maintain O₂ saturation' },
      temp: { setting: 'Alert >37.5°C', priority: 'MEDIUM', note: 'Fever worsens neurologic outcomes — treat proactively' },
    },
    chf: {
      spo2: { setting: '>94%', priority: 'HIGH', note: 'Pulmonary edema impairs gas exchange; monitor closely' },
      hr: { setting: '55-85 bpm', priority: 'HIGH', note: 'Tachycardia reduces ventricular filling time; control HR' },
      rr: { setting: 'High alert: >25 breaths/min', priority: 'HIGH', note: 'Tachypnea indicates worsening pulmonary edema' },
      bp: { setting: 'SBP >90 mmHg; avoid hypotension with diuretics', priority: 'HIGH', note: 'Balance fluid removal with hemodynamic stability' },
    },
    pneumonia: {
      spo2: { setting: '>94% (>88% if COPD comorbidity)', priority: 'HIGH', note: 'Consolidation impairs oxygenation; may need supplemental O₂ escalation' },
      rr: { setting: 'High alert: >25 breaths/min', priority: 'HIGH', note: 'Tachypnea is key severity indicator — see PSI/CURB-65 score' },
      temp: { setting: 'Alert >38.3°C', priority: 'MEDIUM', note: 'Persistent fever may indicate antibiotic failure or complication' },
    },
  };

  const conditionOverride = overrides[condition.id];
  if (conditionOverride && conditionOverride[monitorParam.id]) {
    return conditionOverride[monitorParam.id];
  }

  const defaultParam = base[monitorParam.id];
  return {
    setting: defaultParam.normal,
    priority: 'LOW',
    note: defaultParam.note,
  };
}
