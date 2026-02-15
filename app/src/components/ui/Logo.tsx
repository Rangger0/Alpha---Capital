import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const sizes = {
  sm: { icon: 24, text: 'text-lg' },
  md: { icon: 32, text: 'text-xl' },
  lg: { icon: 40, text: 'text-2xl' },
  xl: { icon: 56, text: 'text-3xl' },
};

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  showText = true,
  className = '' 
}) => {
  const { icon, text } = sizes[size];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A67C52" />
            <stop offset="100%" stopColor="#8B6914" />
          </linearGradient>
        </defs>
        {/* Hexagon background */}
        <path
          d="M20 2L36.5 11.5V30.5L20 40L3.5 30.5V11.5L20 2Z"
          fill="url(#logoGradient)"
        />
        {/* Letter A */}
        <text
          x="20"
          y="28"
          textAnchor="middle"
          fill="white"
          fontSize="20"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          A
        </text>
      </svg>
      {showText && (
        <span className={`font-bold ${text} text-foreground tracking-tight`}>
          Alpha Capital
        </span>
      )}
    </div>
  );
};

export default Logo;
