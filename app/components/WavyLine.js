export const WavyLine = ({ className = "", opacity = 0.3, color = "#F3E9D4" }) => {
  return (
    <svg 
      className={`absolute ${className}`} 
      width="200" 
      height="200" 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <path 
        d="M 0 100 Q 50 50, 100 100 T 200 100" 
        stroke={color} 
        strokeWidth="12" 
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};

export const WavyLineHero = ({ className = "" }) => {
  return (
    <svg 
      className={`absolute ${className}`} 
      width="100%" 
      height="300" 
      viewBox="0 0 1000 300" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path 
        d="M 0 150 Q 125 75, 250 150 T 500 150 T 750 150 T 1000 150" 
        stroke="#F3E9D4" 
        strokeWidth="20" 
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      <path 
        d="M 0 200 Q 150 125, 300 200 T 600 200 T 900 200 T 1200 200" 
        stroke="#F3E9D4" 
        strokeWidth="16" 
        strokeLinecap="round"
        fill="none"
        opacity="0.2"
      />
    </svg>
  );
};

export const WavyLineSmall = ({ className = "", color = "#F3E9D4" }) => {
  return (
    <svg 
      className={`absolute ${className}`} 
      width="120" 
      height="120" 
      viewBox="0 0 120 120" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M 0 60 Q 30 30, 60 60 T 120 60" 
        stroke={color} 
        strokeWidth="8" 
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
};
