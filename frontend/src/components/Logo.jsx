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
          <stop offset="0%" style={{stopColor: '#2B4EFF', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: '#B8F000', stopOpacity: 1}} />
        </linearGradient>
      </defs>
      
      {/* T */}
      <path d="M10 10 H30 M20 10 V40" stroke="url(#logoGradient)" strokeWidth="4" strokeLinecap="round"/>
      
      {/* ru */}
      <text x="35" y="35" fontFamily="Poppins, sans-serif" fontSize="28" fontWeight="800" fill={color}>
        ru
      </text>
      
      {/* S - styled as lightning bolt */}
      <path d="M85 10 L75 25 L82 25 L72 40 M72 40 L82 40" stroke="url(#logoGradient)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      
      {/* cale */}
      <text x="95" y="35" fontFamily="Poppins, sans-serif" fontSize="28" fontWeight="800" fill={color}>
        cale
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
          <stop offset="0%" style={{stopColor: '#2B4EFF', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: '#B8F000', stopOpacity: 1}} />
        </linearGradient>
      </defs>
      
      {/* Lightning bolt S shape */}
      <path 
        d="M30 5 L15 25 L25 25 L10 45 L12 45 M12 45 L25 28 L18 28 L32 8" 
        stroke="url(#iconGradient)" 
        strokeWidth="4" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none"
      />
    </svg>
  );
};