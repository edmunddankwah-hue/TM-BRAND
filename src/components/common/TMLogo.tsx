import React from 'react';

interface TMLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  monogramOnly?: boolean;
  customLogoUrl?: string;
}

export const TMLogo: React.FC<TMLogoProps> = ({
  className = '',
  size = 'md',
  showWordmark = true,
  monogramOnly = false,
  customLogoUrl
}) => {
  // If an external or uploaded custom logo URL is configured, display it
  if (customLogoUrl && customLogoUrl.trim().length > 0) {
    const sizeClasses = {
      sm: 'h-8 max-w-[120px]',
      md: 'h-11 max-w-[160px]',
      lg: 'h-16 max-w-[220px]',
      xl: 'h-24 max-w-[320px]'
    }[size];

    return (
      <img
        src={customLogoUrl}
        alt="TM Brand Logo"
        className={`object-contain ${sizeClasses} ${className}`}
        referrerPolicy="no-referrer"
      />
    );
  }

  // Dimension scaling
  const dimensions = {
    sm: { w: 40, h: 48, viewBox: '0 0 200 240', text: 'text-[11px]' },
    md: { w: 54, h: 64, viewBox: '0 0 200 240', text: 'text-xs' },
    lg: { w: 80, h: 96, viewBox: '0 0 200 240', text: 'text-sm' },
    xl: { w: 120, h: 144, viewBox: '0 0 200 240', text: 'text-base' }
  }[size];

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <svg
        width={dimensions.w}
        height={monogramOnly ? dimensions.h * 0.8 : dimensions.h}
        viewBox={monogramOnly ? "0 0 200 190" : "0 0 200 240"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 hover:scale-[1.02]"
        aria-label="TM Brand Monogram Crest"
      >
        <defs>
          {/* Champagne Gold Gradient */}
          <linearGradient id="tmGoldGrad" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DFC386" />
            <stop offset="35%" stopColor="#C8A35B" />
            <stop offset="70%" stopColor="#A8823B" />
            <stop offset="100%" stopColor="#C8A35B" />
          </linearGradient>

          {/* Emerald Green Gradient */}
          <linearGradient id="tmEmeraldGrad" x1="40" y1="50" x2="160" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B5D47" />
            <stop offset="50%" stopColor="#004D3A" />
            <stop offset="100%" stopColor="#053326" />
          </linearGradient>

          {/* Deep Forest Shadow Gradient */}
          <linearGradient id="tmForestShadow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#003527" />
            <stop offset="100%" stopColor="#022119" />
          </linearGradient>

          {/* Subtle Drop Shadow */}
          <filter id="tmSoftGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#083628" floodOpacity="0.15" />
          </filter>
        </defs>

        <g filter="url(#tmSoftGlow)">
          {/* --- LETTER T (Gold Serif Monogram) --- */}
          {/* Top Crossbar */}
          <path
            d="M 22 42 
               L 22 28 
               C 35 28 38 24 40 18 
               L 160 18 
               C 162 24 165 28 178 28 
               L 178 42 
               L 162 42 
               C 152 42 148 40 144 32 
               L 118 32 
               L 118 80
               L 118 136
               C 118 152 126 158 142 160
               L 142 168
               L 58 168
               L 58 160
               C 74 158 82 152 82 136
               L 82 32
               L 56 32
               C 52 40 48 42 38 42
               Z"
            fill="url(#tmGoldGrad)"
          />

          {/* Gold stem facet highlight */}
          <path
            d="M 94 32 L 106 32 L 106 160 L 94 160 Z"
            fill="#FFF"
            opacity="0.12"
          />

          {/* --- CRISP WHITE RELIEF OUTLINE BEHIND M --- */}
          <path
            d="M 38 152 
               L 38 44 
               C 44 48 54 50 68 50 
               L 72 50 
               L 100 126 
               L 128 50 
               L 132 50 
               C 146 50 156 48 162 44 
               L 162 152 
               C 154 148 144 146 130 146 
               L 130 76 
               L 104 144 
               L 96 144 
               L 70 76 
               L 70 146 
               C 56 146 46 148 38 152 
               Z"
            stroke="#F7F4EE"
            strokeWidth="5"
            strokeLinejoin="miter"
            fill="none"
          />

          {/* --- LETTER M (Rich Emerald Green Serif) --- */}
          <path
            d="M 40 150 
               L 40 46 
               C 46 49 55 51 68 51 
               L 71 51 
               L 100 124 
               L 129 51 
               L 132 51 
               C 145 51 154 49 160 46 
               L 160 150 
               C 152 147 143 145 131 145 
               L 131 74 
               L 104 141 
               L 96 141 
               L 69 74 
               L 69 145 
               C 57 145 48 147 40 150 
               Z"
            fill="url(#tmEmeraldGrad)"
          />

          {/* Left diagonal leg shadow facet for M */}
          <path
            d="M 71 51 L 100 124 L 96 124 L 69 51 Z"
            fill="url(#tmForestShadow)"
            opacity="0.4"
          />

          {/* Right vertical leg bevel */}
          <path
            d="M 160 46 L 160 150 C 152 147 143 145 131 145 L 131 74 Z"
            fill="url(#tmEmeraldGrad)"
          />
        </g>

        {/* --- TM Wordmark below monogram --- */}
        {!monogramOnly && showWordmark && (
          <text
            x="100"
            y="218"
            textAnchor="middle"
            fill="#004D3A"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="30"
            fontWeight="700"
            letterSpacing="6"
          >
            TM
          </text>
        )}
      </svg>
    </div>
  );
};
