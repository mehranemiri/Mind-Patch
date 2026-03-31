const HeartIcon = ({ color = '#E05C5C' }) => (
  <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
    {/* Anatomical heart */}
    <path d="M50 80 C30 65 8 55 8 35 C8 20 18 10 32 12 C40 13 46 18 50 24 C54 18 60 13 68 12 C82 10 92 20 92 35 C92 55 70 65 50 80Z"
      fill={color} stroke="#C04040" strokeWidth="2" />
    {/* Aorta */}
    <path d="M45 24 C42 18 40 12 44 6 C48 2 54 2 56 6 C58 10 56 16 53 22"
      fill="none" stroke="#C04040" strokeWidth="4" strokeLinecap="round" />
    {/* Pulmonary artery */}
    <path d="M38 28 C32 22 26 18 20 20 C16 22 15 28 18 32"
      fill="none" stroke="#C04040" strokeWidth="3.5" strokeLinecap="round" />
    {/* Highlight */}
    <path d="M22 32 C18 26 20 16 28 14 C34 13 40 18 43 24"
      fill="none" stroke="#FF8080" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
    {/* Veins */}
    <path d="M50 55 C45 50 38 44 35 38" fill="none" stroke="#C04040" strokeWidth="2" opacity="0.5" />
    <path d="M50 55 C56 50 62 44 64 38" fill="none" stroke="#C04040" strokeWidth="2" opacity="0.5" />
  </svg>
);

const LungsIcon = ({ color = '#E07B5C' }) => (
  <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
    {/* Trachea */}
    <rect x="55" y="5" width="10" height="25" rx="5" fill={color} stroke="#C05A3C" strokeWidth="1.5" />
    {/* Left bronchus */}
    <path d="M60 28 C55 32 40 32 35 38" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
    {/* Right bronchus */}
    <path d="M60 28 C65 32 80 32 85 38" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
    {/* Left lung */}
    <path d="M20 38 C10 38 8 45 10 55 C12 65 16 78 25 85 C32 90 40 88 45 82 C50 76 50 68 48 60 C46 50 42 42 35 38 Z"
      fill={color} stroke="#C05A3C" strokeWidth="1.5" />
    {/* Right lung */}
    <path d="M100 38 C110 38 112 45 110 55 C108 65 104 78 95 85 C88 90 80 88 75 82 C70 76 70 68 72 60 C74 50 78 42 85 38 Z"
      fill={color} stroke="#C05A3C" strokeWidth="1.5" />
    {/* Left bronchial tree */}
    <path d="M35 38 C30 48 26 56 24 65" fill="none" stroke="#C05A3C" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    <path d="M35 38 C32 52 30 60 28 68" fill="none" stroke="#C05A3C" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    <path d="M35 42 C42 50 44 58 42 68" fill="none" stroke="#C05A3C" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    {/* Right bronchial tree */}
    <path d="M85 38 C90 48 94 56 96 65" fill="none" stroke="#C05A3C" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    <path d="M85 38 C88 52 90 60 92 68" fill="none" stroke="#C05A3C" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    <path d="M85 42 C78 50 76 58 78 68" fill="none" stroke="#C05A3C" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    {/* Highlight */}
    <path d="M22 48 C16 52 14 60 18 68" fill="none" stroke="#FF9070" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    <path d="M98 48 C104 52 106 60 102 68" fill="none" stroke="#FF9070" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
  </svg>
);

const AsthmaIcon = ({ color = '#5CA8E0' }) => (
  <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
    {/* Inflamed airways - trachea */}
    <rect x="53" y="5" width="14" height="22" rx="7" fill={color} stroke="#3080C0" strokeWidth="2" />
    {/* Left bronchus */}
    <path d="M60 25 C54 30 38 30 32 36" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" />
    {/* Right bronchus */}
    <path d="M60 25 C66 30 82 30 88 36" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" />
    {/* Left lung - slightly smaller (hyperinflated) */}
    <path d="M18 36 C8 36 6 44 8 55 C10 66 15 78 24 85 C32 91 42 88 46 80 C50 72 50 63 47 54 C44 44 38 37 32 36 Z"
      fill={color} stroke="#3080C0" strokeWidth="1.5" opacity="0.8" />
    {/* Right lung */}
    <path d="M102 36 C112 36 114 44 112 55 C110 66 105 78 96 85 C88 91 78 88 74 80 C70 72 70 63 73 54 C76 44 82 37 88 36 Z"
      fill={color} stroke="#3080C0" strokeWidth="1.5" opacity="0.8" />
    {/* Constriction indicator */}
    <path d="M24 52 C22 56 22 62 24 66" fill="none" stroke="#FF6060" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M96 52 C98 56 98 62 96 66" fill="none" stroke="#FF6060" strokeWidth="2.5" strokeLinecap="round" />
    {/* Mucus plugs */}
    <circle cx="28" cy="60" r="4" fill="#F0D060" opacity="0.8" />
    <circle cx="92" cy="60" r="4" fill="#F0D060" opacity="0.8" />
  </svg>
);

const SepsisIcon = ({ color = '#E0C45C' }) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    {/* Bacteria cell */}
    <ellipse cx="50" cy="50" rx="28" ry="22" fill={color} stroke="#C0A030" strokeWidth="2" />
    {/* Flagella */}
    <path d="M22 45 C14 38 10 28 14 20" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M24 55 C16 58 10 68 14 76" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M78 45 C86 38 90 28 86 20" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M76 55 C84 58 90 68 86 76" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    {/* Cell nucleus */}
    <ellipse cx="50" cy="50" rx="12" ry="9" fill="#C0A030" opacity="0.7" />
    {/* DNA strands */}
    <path d="M44 47 C47 44 53 56 56 53" fill="none" stroke="#A08020" strokeWidth="1.5" />
    <path d="M44 53 C47 50 53 50 56 47" fill="none" stroke="#A08020" strokeWidth="1.5" />
    {/* Danger indicators around */}
    <path d="M50 8 L53 16 L61 16 L55 21 L57 29 L50 24 L43 29 L45 21 L39 16 L47 16 Z"
      fill="#FF6060" stroke="#CC2020" strokeWidth="1" opacity="0.9" />
    <text x="50" y="22" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">!</text>
  </svg>
);

const BloodPressureIcon = ({ color = '#C45CE0' }) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    {/* Blood pressure gauge */}
    <circle cx="50" cy="55" r="38" fill="#F0F0F0" stroke={color} strokeWidth="3" />
    <circle cx="50" cy="55" r="30" fill="white" stroke="#E0E0E0" strokeWidth="1" />
    {/* Gauge arc */}
    <path d="M20 75 A 32 32 0 1 1 80 75" fill="none" stroke="#E0E0E0" strokeWidth="6" strokeLinecap="round" />
    <path d="M20 75 A 32 32 0 0 1 65 28" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
    {/* Danger zone - red */}
    <path d="M65 28 A 32 32 0 0 1 80 75" fill="none" stroke="#FF4040" strokeWidth="6" strokeLinecap="round" />
    {/* Needle - pointing high */}
    <line x1="50" y1="55" x2="70" y2="32" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="50" cy="55" r="4" fill="#555" />
    {/* Labels */}
    <text x="20" y="90" fontSize="9" fill="#666" textAnchor="middle">LOW</text>
    <text x="80" y="90" fontSize="9" fill="#FF4040" textAnchor="middle">HIGH</text>
    <text x="50" y="95" fontSize="8" fill="#333" textAnchor="middle">mmHg</text>
    {/* Cuff arm band at top */}
    <rect x="34" y="8" width="32" height="18" rx="4" fill={color} opacity="0.8" />
    <text x="50" y="20" fontSize="8" fill="white" textAnchor="middle" fontWeight="bold">BP</text>
  </svg>
);

const BrainIcon = ({ color = '#5CE0D4' }) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    {/* Brain outline - left hemisphere */}
    <path d="M50 15 C40 15 28 18 22 28 C14 40 14 55 22 65 C30 76 42 80 50 80Z"
      fill={color} stroke="#40B0A8" strokeWidth="2" />
    {/* Brain outline - right hemisphere */}
    <path d="M50 15 C60 15 72 18 78 28 C86 40 86 55 78 65 C70 76 58 80 50 80Z"
      fill={color} stroke="#40B0A8" strokeWidth="2" opacity="0.85" />
    {/* Corpus callosum divider */}
    <line x1="50" y1="15" x2="50" y2="80" stroke="#40B0A8" strokeWidth="2" />
    {/* Brain folds - left */}
    <path d="M30 35 C26 40 26 48 30 52" fill="none" stroke="#40B0A8" strokeWidth="2" strokeLinecap="round" />
    <path d="M28 55 C24 60 26 68 30 70" fill="none" stroke="#40B0A8" strokeWidth="2" strokeLinecap="round" />
    <path d="M36 25 C32 30 32 36 36 40" fill="none" stroke="#40B0A8" strokeWidth="2" strokeLinecap="round" />
    {/* Brain folds - right */}
    <path d="M70 35 C74 40 74 48 70 52" fill="none" stroke="#40B0A8" strokeWidth="2" strokeLinecap="round" />
    <path d="M72 55 C76 60 74 68 70 70" fill="none" stroke="#40B0A8" strokeWidth="2" strokeLinecap="round" />
    <path d="M64 25 C68 30 68 36 64 40" fill="none" stroke="#40B0A8" strokeWidth="2" strokeLinecap="round" />
    {/* Stroke indicator - blockage on right side */}
    <circle cx="68" cy="42" r="8" fill="#FF6060" opacity="0.85" />
    <line x1="64" y1="38" x2="72" y2="46" stroke="white" strokeWidth="2.5" />
    <line x1="72" y1="38" x2="64" y2="46" stroke="white" strokeWidth="2.5" />
  </svg>
);

const HeartFailureIcon = ({ color = '#E05C8A' }) => (
  <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
    {/* Broken heart */}
    <path d="M50 80 C30 65 8 55 8 35 C8 20 18 10 32 12 C40 13 46 18 50 24 C54 18 60 13 68 12 C82 10 92 20 92 35 C92 55 70 65 50 80Z"
      fill={color} stroke="#C03060" strokeWidth="2" opacity="0.9" />
    {/* Crack / fracture line */}
    <path d="M50 24 L45 40 L55 45 L48 65 L52 65 L58 45 L48 40 L53 24"
      fill="none" stroke="#800030" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Fluid waves (indicating congestion) */}
    <path d="M20 70 Q30 65 40 70 Q50 75 60 70 Q70 65 80 70"
      fill="none" stroke="#90B0E0" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    <path d="M18 78 Q28 73 38 78 Q48 83 58 78 Q68 73 78 78"
      fill="none" stroke="#90B0E0" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    {/* Aorta */}
    <path d="M45 24 C42 18 40 12 44 6 C48 2 54 2 56 6"
      fill="none" stroke="#C03060" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const PneumoniaIcon = ({ color = '#8AE05C' }) => (
  <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
    {/* Trachea */}
    <rect x="55" y="5" width="10" height="22" rx="5" fill={color} stroke="#60B030" strokeWidth="1.5" />
    {/* Left bronchus */}
    <path d="M60 25 C54 30 38 30 32 36" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
    {/* Right bronchus */}
    <path d="M60 25 C66 30 82 30 88 36" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
    {/* Left lung - darker/opaque to show consolidation */}
    <path d="M18 36 C8 36 6 44 8 55 C10 66 15 78 24 85 C32 91 42 88 46 80 C50 72 50 63 47 54 C44 44 38 37 32 36 Z"
      fill={color} stroke="#60B030" strokeWidth="1.5" />
    {/* Right lung - with consolidation patch */}
    <path d="M102 36 C112 36 114 44 112 55 C110 66 105 78 96 85 C88 91 78 88 74 80 C70 72 70 63 73 54 C76 44 82 37 88 36 Z"
      fill={color} stroke="#60B030" strokeWidth="1.5" />
    {/* Consolidation patch */}
    <ellipse cx="88" cy="62" rx="14" ry="16" fill="#C08030" opacity="0.7" />
    {/* Fluid level */}
    <path d="M77 72 Q88 68 99 72" fill="none" stroke="#C06010" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Monitor parameter icons
const SpO2Icon = ({ color = '#5CE0A0' }) => (
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="80" rx="8" fill="#1A2A1A" />
    {/* O2 sat display */}
    <text x="60" y="22" textAnchor="middle" fontSize="10" fill={color} fontFamily="monospace">SpO₂</text>
    <text x="60" y="48" textAnchor="middle" fontSize="26" fill={color} fontFamily="monospace" fontWeight="bold">97%</text>
    {/* Pulse wave */}
    <path d="M10 65 L30 65 L38 50 L44 78 L50 42 L56 78 L62 65 L110 65"
      fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ECGIcon = ({ color = '#E05C5C' }) => (
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="80" rx="8" fill="#1A1A2A" />
    <text x="60" y="16" textAnchor="middle" fontSize="9" fill={color} fontFamily="monospace">HR  bpm</text>
    <text x="60" y="42" textAnchor="middle" fontSize="26" fill={color} fontFamily="monospace" fontWeight="bold">82</text>
    {/* ECG trace */}
    <path d="M5 62 L20 62 L25 55 L28 70 L32 42 L36 70 L40 55 L45 62 L65 62 L70 55 L73 70 L77 42 L81 70 L85 55 L90 62 L115 62"
      fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BPMonitorIcon = ({ color = '#C45CE0' }) => (
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="80" rx="8" fill="#1A1A2A" />
    <text x="60" y="16" textAnchor="middle" fontSize="9" fill={color} fontFamily="monospace">NIBP mmHg</text>
    <text x="60" y="42" textAnchor="middle" fontSize="22" fill={color} fontFamily="monospace" fontWeight="bold">128/84</text>
    <text x="60" y="58" textAnchor="middle" fontSize="11" fill="#9090FF" fontFamily="monospace">MAP: 98</text>
    {/* Trend arrow */}
    <path d="M95 68 L108 60 L108 65 L115 65 L115 70 L108 70 L108 75 Z" fill={color} opacity="0.7" />
  </svg>
);

const RRIcon = ({ color = '#5CA8E0' }) => (
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="80" rx="8" fill="#1A1A2A" />
    <text x="60" y="16" textAnchor="middle" fontSize="9" fill={color} fontFamily="monospace">RR  /min</text>
    <text x="60" y="42" textAnchor="middle" fontSize="26" fill={color} fontFamily="monospace" fontWeight="bold">16</text>
    {/* Respiratory wave */}
    <path d="M5 65 Q18 45 30 65 Q42 85 55 65 Q68 45 80 65 Q92 85 105 65 Q112 55 115 65"
      fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const ThermometerIcon = ({ color = '#E0C45C' }) => (
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="80" rx="8" fill="#1A1A2A" />
    <text x="70" y="16" textAnchor="middle" fontSize="9" fill={color} fontFamily="monospace">TEMP  °C</text>
    <text x="70" y="46" textAnchor="middle" fontSize="26" fill={color} fontFamily="monospace" fontWeight="bold">37.2</text>
    {/* Thermometer graphic */}
    <rect x="20" y="12" width="12" height="44" rx="6" fill="#333" stroke={color} strokeWidth="1.5" />
    <rect x="23" y="30" width="6" height="24" rx="3" fill={color} opacity="0.8" />
    <circle cx="26" cy="60" r="8" fill={color} />
    <circle cx="26" cy="60" r="5" fill="white" opacity="0.3" />
  </svg>
);

const CapnographyIcon = ({ color = '#E07B5C' }) => (
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="80" rx="8" fill="#1A1A2A" />
    <text x="60" y="16" textAnchor="middle" fontSize="9" fill={color} fontFamily="monospace">EtCO₂  mmHg</text>
    <text x="60" y="42" textAnchor="middle" fontSize="26" fill={color} fontFamily="monospace" fontWeight="bold">38</text>
    {/* Capnography waveform - square wave */}
    <path d="M5 65 L15 65 L15 48 L35 48 L35 65 L50 65 L50 48 L70 48 L70 65 L85 65 L85 48 L105 48 L105 65 L115 65"
      fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const iconMap = {
  heart: HeartIcon,
  lungs: LungsIcon,
  asthma: AsthmaIcon,
  sepsis: SepsisIcon,
  bloodpressure: BloodPressureIcon,
  brain: BrainIcon,
  heartfailure: HeartFailureIcon,
  pneumonia: PneumoniaIcon,
  spo2: SpO2Icon,
  ecg: ECGIcon,
  bp_monitor: BPMonitorIcon,
  rr: RRIcon,
  thermometer: ThermometerIcon,
  capnography: CapnographyIcon,
};

export default function ConditionIcon({ iconId, color, size = 80 }) {
  const Component = iconMap[iconId];
  if (!Component) return null;
  return (
    <div style={{ width: size, height: size * 0.85 }}>
      <Component color={color} />
    </div>
  );
}
