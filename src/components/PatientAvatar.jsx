// SVG cartoon faces for each patient type
const AvatarBoy10 = () => (
  <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
    {/* Hair */}
    <ellipse cx="50" cy="28" rx="30" ry="22" fill="#5C3A1E" />
    <rect x="20" y="28" width="60" height="12" fill="#5C3A1E" />
    {/* Face */}
    <ellipse cx="50" cy="58" rx="28" ry="32" fill="#FDBCB4" />
    {/* Ears */}
    <ellipse cx="22" cy="58" rx="5" ry="7" fill="#FDBCB4" />
    <ellipse cx="78" cy="58" rx="5" ry="7" fill="#FDBCB4" />
    {/* Eyes */}
    <ellipse cx="38" cy="52" rx="7" ry="8" fill="white" />
    <ellipse cx="62" cy="52" rx="7" ry="8" fill="white" />
    <circle cx="38" cy="53" r="4" fill="#5C3A1E" />
    <circle cx="62" cy="53" r="4" fill="#5C3A1E" />
    <circle cx="39" cy="51" r="1.5" fill="white" />
    <circle cx="63" cy="51" r="1.5" fill="white" />
    {/* Nose */}
    <ellipse cx="50" cy="64" rx="4" ry="3" fill="#F0A090" />
    {/* Smile */}
    <path d="M 38 74 Q 50 84 62 74" stroke="#C0706A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Cheeks */}
    <ellipse cx="30" cy="68" rx="7" ry="5" fill="#FFB0A0" opacity="0.5" />
    <ellipse cx="70" cy="68" rx="7" ry="5" fill="#FFB0A0" opacity="0.5" />
  </svg>
);

const AvatarGirl8 = () => (
  <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
    {/* Hair */}
    <ellipse cx="50" cy="26" rx="32" ry="24" fill="#2C1810" />
    <rect x="18" y="30" width="64" height="14" fill="#2C1810" />
    {/* Pigtail accents */}
    <ellipse cx="18" cy="48" rx="7" ry="14" fill="#2C1810" />
    <ellipse cx="82" cy="48" rx="7" ry="14" fill="#2C1810" />
    {/* Face */}
    <ellipse cx="50" cy="58" rx="27" ry="31" fill="#FDBCB4" />
    {/* Ears */}
    <ellipse cx="23" cy="58" rx="5" ry="7" fill="#FDBCB4" />
    <ellipse cx="77" cy="58" rx="5" ry="7" fill="#FDBCB4" />
    {/* Eyes */}
    <ellipse cx="38" cy="52" rx="7" ry="8" fill="white" />
    <ellipse cx="62" cy="52" rx="7" ry="8" fill="white" />
    <circle cx="38" cy="53" r="4" fill="#3D2B1F" />
    <circle cx="62" cy="53" r="4" fill="#3D2B1F" />
    <circle cx="39" cy="51" r="1.5" fill="white" />
    <circle cx="63" cy="51" r="1.5" fill="white" />
    {/* Eyelashes */}
    <path d="M31 46 L29 43" stroke="#2C1810" strokeWidth="1.5" />
    <path d="M35 44 L34 41" stroke="#2C1810" strokeWidth="1.5" />
    <path d="M69 46 L71 43" stroke="#2C1810" strokeWidth="1.5" />
    <path d="M65 44 L66 41" stroke="#2C1810" strokeWidth="1.5" />
    {/* Nose */}
    <ellipse cx="50" cy="63" rx="3.5" ry="3" fill="#F0A090" />
    {/* Smile */}
    <path d="M 39 73 Q 50 83 61 73" stroke="#C0706A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Cheeks */}
    <ellipse cx="30" cy="67" rx="8" ry="5" fill="#FFB0A0" opacity="0.5" />
    <ellipse cx="70" cy="67" rx="8" ry="5" fill="#FFB0A0" opacity="0.5" />
  </svg>
);

const AvatarWoman25 = () => (
  <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
    {/* Long hair */}
    <ellipse cx="50" cy="26" rx="32" ry="24" fill="#2C1810" />
    <rect x="18" y="34" width="8" height="55" rx="4" fill="#2C1810" />
    <rect x="74" y="34" width="8" height="55" rx="4" fill="#2C1810" />
    {/* Face */}
    <ellipse cx="50" cy="58" rx="27" ry="31" fill="#F5C5A3" />
    {/* Ears */}
    <ellipse cx="23" cy="57" rx="5" ry="7" fill="#F5C5A3" />
    <ellipse cx="77" cy="57" rx="5" ry="7" fill="#F5C5A3" />
    {/* Earrings */}
    <circle cx="23" cy="65" r="2.5" fill="#FFD700" />
    <circle cx="77" cy="65" r="2.5" fill="#FFD700" />
    {/* Eyes */}
    <ellipse cx="38" cy="51" rx="7" ry="7.5" fill="white" />
    <ellipse cx="62" cy="51" rx="7" ry="7.5" fill="white" />
    <circle cx="38" cy="52" r="4" fill="#2C1810" />
    <circle cx="62" cy="52" r="4" fill="#2C1810" />
    <circle cx="39" cy="50" r="1.5" fill="white" />
    <circle cx="63" cy="50" r="1.5" fill="white" />
    {/* Eyebrows */}
    <path d="M30 44 Q38 41 46 44" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M54 44 Q62 41 70 44" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Nose */}
    <path d="M46 60 Q50 65 54 60" stroke="#D4956A" strokeWidth="1.5" fill="none" />
    {/* Lips */}
    <path d="M40 72 Q50 77 60 72" stroke="#E07070" strokeWidth="2.5" fill="#F09090" strokeLinecap="round" />
    {/* Cheeks */}
    <ellipse cx="29" cy="65" rx="7" ry="5" fill="#FFB0A0" opacity="0.4" />
    <ellipse cx="71" cy="65" rx="7" ry="5" fill="#FFB0A0" opacity="0.4" />
  </svg>
);

const AvatarWoman47 = () => (
  <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
    {/* Hair - medium brown */}
    <ellipse cx="50" cy="26" rx="32" ry="24" fill="#4A2C00" />
    <rect x="18" y="34" width="8" height="40" rx="4" fill="#4A2C00" />
    <rect x="74" y="34" width="8" height="40" rx="4" fill="#4A2C00" />
    {/* Face */}
    <ellipse cx="50" cy="58" rx="28" ry="32" fill="#C68642" />
    {/* Ears */}
    <ellipse cx="22" cy="58" rx="5" ry="7" fill="#C68642" />
    <ellipse cx="78" cy="58" rx="5" ry="7" fill="#C68642" />
    {/* Eyes */}
    <ellipse cx="38" cy="51" rx="7" ry="7" fill="white" />
    <ellipse cx="62" cy="51" rx="7" ry="7" fill="white" />
    <circle cx="38" cy="52" r="4" fill="#2C1810" />
    <circle cx="62" cy="52" r="4" fill="#2C1810" />
    <circle cx="39" cy="50" r="1.5" fill="white" />
    <circle cx="63" cy="50" r="1.5" fill="white" />
    {/* Subtle crow's feet */}
    <path d="M69 47 L73 44" stroke="#A07040" strokeWidth="1" opacity="0.6" />
    <path d="M70 50 L75 49" stroke="#A07040" strokeWidth="1" opacity="0.6" />
    {/* Eyebrows - slightly heavy */}
    <path d="M30 44 Q38 41 46 44" stroke="#4A2C00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M54 44 Q62 41 70 44" stroke="#4A2C00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Nose */}
    <path d="M46 61 Q50 67 54 61" stroke="#A07040" strokeWidth="1.5" fill="none" />
    {/* Lips */}
    <path d="M40 73 Q50 78 60 73" stroke="#C07060" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Subtle nasolabial fold */}
    <path d="M36 65 Q34 72 36 77" stroke="#A07040" strokeWidth="1" fill="none" opacity="0.5" />
    <path d="M64 65 Q66 72 64 77" stroke="#A07040" strokeWidth="1" fill="none" opacity="0.5" />
  </svg>
);

const AvatarMan55 = () => (
  <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
    {/* Gray hair */}
    <ellipse cx="50" cy="26" rx="30" ry="22" fill="#808080" />
    <rect x="20" y="30" width="60" height="10" fill="#808080" />
    {/* Face */}
    <ellipse cx="50" cy="58" rx="28" ry="32" fill="#D2946B" />
    {/* Ears */}
    <ellipse cx="22" cy="58" rx="5" ry="7" fill="#D2946B" />
    <ellipse cx="78" cy="58" rx="5" ry="7" fill="#D2946B" />
    {/* Eyes */}
    <ellipse cx="37" cy="51" rx="7" ry="6.5" fill="white" />
    <ellipse cx="63" cy="51" rx="7" ry="6.5" fill="white" />
    <circle cx="37" cy="52" r="3.5" fill="#3D2B1F" />
    <circle cx="63" cy="52" r="3.5" fill="#3D2B1F" />
    <circle cx="38" cy="50" r="1.5" fill="white" />
    <circle cx="64" cy="50" r="1.5" fill="white" />
    {/* Bushy eyebrows */}
    <path d="M29 44 Q37 40 45 43" stroke="#606060" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M55 43 Q63 40 71 44" stroke="#606060" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    {/* Nose */}
    <ellipse cx="50" cy="65" rx="5" ry="4" fill="#B87040" />
    {/* Stubble / beard shadow */}
    <ellipse cx="50" cy="75" rx="18" ry="10" fill="#B08060" opacity="0.3" />
    {/* Lips */}
    <path d="M40 73 Q50 77 60 73" stroke="#A06050" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Wrinkles */}
    <path d="M22 50 Q20 58 22 66" stroke="#A07040" strokeWidth="1" fill="none" opacity="0.5" />
    <path d="M78 50 Q80 58 78 66" stroke="#A07040" strokeWidth="1" fill="none" opacity="0.5" />
  </svg>
);

const AvatarWoman65 = () => (
  <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
    {/* White bun hair */}
    <ellipse cx="50" cy="22" rx="24" ry="18" fill="#D3D3D3" />
    <circle cx="50" cy="18" r="12" fill="#E8E8E8" />
    {/* Face */}
    <ellipse cx="50" cy="60" rx="28" ry="31" fill="#FDBCB4" />
    {/* Ears */}
    <ellipse cx="22" cy="60" rx="5" ry="7" fill="#FDBCB4" />
    <ellipse cx="78" cy="60" rx="5" ry="7" fill="#FDBCB4" />
    {/* Earrings - pearl */}
    <circle cx="22" cy="67" r="3" fill="#FFFAF0" stroke="#D4AF37" strokeWidth="1" />
    <circle cx="78" cy="67" r="3" fill="#FFFAF0" stroke="#D4AF37" strokeWidth="1" />
    {/* Eyes - kind, slightly smaller */}
    <ellipse cx="37" cy="53" rx="6.5" ry="6" fill="white" />
    <ellipse cx="63" cy="53" rx="6.5" ry="6" fill="white" />
    <circle cx="37" cy="54" r="3.5" fill="#5C4033" />
    <circle cx="63" cy="54" r="3.5" fill="#5C4033" />
    <circle cx="38" cy="52" r="1.5" fill="white" />
    <circle cx="64" cy="52" r="1.5" fill="white" />
    {/* Crow's feet */}
    <path d="M68 49 L73 46" stroke="#D09070" strokeWidth="1.2" opacity="0.7" />
    <path d="M69 53 L75 52" stroke="#D09070" strokeWidth="1.2" opacity="0.7" />
    <path d="M68 57 L73 58" stroke="#D09070" strokeWidth="1.2" opacity="0.7" />
    {/* Eyebrows - light */}
    <path d="M30 46 Q37 43 44 46" stroke="#C0A090" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M56 46 Q63 43 70 46" stroke="#C0A090" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Nose */}
    <path d="M46 63 Q50 69 54 63" stroke="#D09070" strokeWidth="1.5" fill="none" />
    {/* Smile with laugh lines */}
    <path d="M39 73 Q50 81 61 73" stroke="#C08070" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M36 67 Q33 74 35 80" stroke="#D09070" strokeWidth="1.2" fill="none" opacity="0.7" />
    <path d="M64 67 Q67 74 65 80" stroke="#D09070" strokeWidth="1.2" fill="none" opacity="0.7" />
    {/* Rosy cheeks */}
    <ellipse cx="29" cy="67" rx="7" ry="5" fill="#FFB0A0" opacity="0.45" />
    <ellipse cx="71" cy="67" rx="7" ry="5" fill="#FFB0A0" opacity="0.45" />
  </svg>
);

const AvatarMan78 = () => (
  <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
    {/* Bald head with some white side hair */}
    <ellipse cx="50" cy="32" rx="28" ry="26" fill="#C68642" />
    {/* Side hair wisps */}
    <ellipse cx="22" cy="38" rx="8" ry="12" fill="#C0C0C0" />
    <ellipse cx="78" cy="38" rx="8" ry="12" fill="#C0C0C0" />
    {/* Face */}
    <ellipse cx="50" cy="62" rx="27" ry="30" fill="#C68642" />
    {/* Jowls */}
    <ellipse cx="30" cy="80" rx="12" ry="8" fill="#C68642" opacity="0.7" />
    <ellipse cx="70" cy="80" rx="12" ry="8" fill="#C68642" opacity="0.7" />
    {/* Ears */}
    <ellipse cx="22" cy="60" rx="6" ry="9" fill="#C68642" />
    <ellipse cx="78" cy="60" rx="6" ry="9" fill="#C68642" />
    {/* Eyes - somewhat squinting */}
    <ellipse cx="37" cy="53" rx="7" ry="5.5" fill="white" />
    <ellipse cx="63" cy="53" rx="7" ry="5.5" fill="white" />
    <circle cx="37" cy="54" r="3.5" fill="#3D2B1F" />
    <circle cx="63" cy="54" r="3.5" fill="#3D2B1F" />
    <circle cx="38" cy="52" r="1.5" fill="white" />
    <circle cx="64" cy="52" r="1.5" fill="white" />
    {/* Heavy eyebrows - gray */}
    <path d="M28 46 Q37 41 46 45" stroke="#A0A0A0" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M54 45 Q63 41 72 46" stroke="#A0A0A0" strokeWidth="4" fill="none" strokeLinecap="round" />
    {/* Deep forehead wrinkles */}
    <path d="M30 36 Q50 32 70 36" stroke="#A07040" strokeWidth="1.2" fill="none" opacity="0.6" />
    <path d="M34 40 Q50 37 66 40" stroke="#A07040" strokeWidth="1" fill="none" opacity="0.5" />
    {/* Nose - bulbous */}
    <ellipse cx="50" cy="66" rx="6" ry="5" fill="#A06030" />
    {/* Frown / neutral lips */}
    <path d="M39 75 Q50 73 61 75" stroke="#906050" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Deep nasolabial folds */}
    <path d="M35 63 Q31 72 33 80" stroke="#A07040" strokeWidth="1.5" fill="none" opacity="0.7" />
    <path d="M65 63 Q69 72 67 80" stroke="#A07040" strokeWidth="1.5" fill="none" opacity="0.7" />
  </svg>
);

const avatarMap = {
  boy10: AvatarBoy10,
  girl8: AvatarGirl8,
  woman25: AvatarWoman25,
  woman47: AvatarWoman47,
  man55: AvatarMan55,
  woman65: AvatarWoman65,
  man78: AvatarMan78,
};

export default function PatientAvatar({ patientId, size = 80 }) {
  const Component = avatarMap[patientId] || AvatarWoman25;
  return (
    <div style={{ width: size, height: size }}>
      <Component />
    </div>
  );
}
