export const TruScaleLogo = ({ className = "w-32 h-auto", color = "currentColor" }) => {
  return (
    <svg 
      viewBox="0 0 200 50" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{stopColor: '#3D5AFE', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: '#AAFF00', stopOpacity: 1}} />
        </linearGradient>
      </defs>
      
      {/* Blue bars representing TruScale icon */}
      <rect x="10" y="20" width="4" height="10" fill="#3D5AFE" rx="2"/>
      <rect x="16" y="15" width="4" height="15" fill="#3D5AFE" rx="2"/>
      <rect x="22" y="10" width="4" height="20" fill="#3D5AFE" rx="2"/>
      
      {/* TruScale Text */}
      <text x="35" y="32" fontFamily="Poppins, sans-serif" fontSize="22" fontWeight="700" fill={color}>
        TruScale
      </text>
    </svg>
  );
};

export const TruScaleIcon = ({ size = 32 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 50 50" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: '#3D5AFE', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: '#AAFF00', stopOpacity: 1}} />
        </linearGradient>
      </defs>
      
      {/* Blue ascending bars */}
      <rect x="10" y="25" width="6" height="15" fill="#3D5AFE" rx="3"/>
      <rect x="20" y="18" width="6" height="22" fill="#3D5AFE" rx="3"/>
      <rect x="30" y="10" width="6" height="30" fill="#3D5AFE" rx="3"/>
    </svg>
  );
};