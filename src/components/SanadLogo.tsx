import React from 'react';

interface SanadLogoProps {
  variant?: 'full' | 'horizontal' | 'symbol' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showSubtitle?: boolean;
}

export const SanadLogo: React.FC<SanadLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
  showSubtitle = true,
}) => {
  // Size mapping
  const sizeClasses = {
    sm: 'h-9 text-xs',
    md: 'h-12 text-sm',
    lg: 'h-16 text-base',
    xl: 'h-24 text-lg',
  };

  const iconSize = {
    sm: 36,
    md: 48,
    lg: 64,
    xl: 96,
  }[size];

  // SVG Emblem matching the official SANAD visual identity
  const Emblem = ({ width = iconSize, height = iconSize }: { width?: number; height?: number }) => (
    <svg
      width={width}
      height={height}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 hover:scale-105"
      id="sanad-brand-emblem-svg"
    >
      {/* Circle Deep Green Background */}
      <circle cx="250" cy="250" r="240" fill="#063E35" stroke="#C7A24A" strokeWidth="6" />

      {/* Outer Subtle Accent Ring */}
      <circle cx="250" cy="250" r="232" fill="none" stroke="rgba(199, 162, 74, 0.25)" strokeWidth="2" strokeDasharray="6 6" />

      {/* Open Book Vector Graphics (White) */}
      <g id="book-shape">
        {/* Left Page Curve */}
        <path
          d="M250 260 C210 230 150 220 110 240 L110 135 C150 120 210 128 250 155 Z"
          fill="#FFFFFF"
        />
        {/* Right Page Curve */}
        <path
          d="M250 260 C290 230 350 220 390 240 L390 135 C350 120 290 128 250 155 Z"
          fill="#FFFFFF"
        />
        {/* Book Outer Backing */}
        <path
          d="M100 248 C145 228 208 238 250 268 C292 238 355 228 400 248 L405 258 C360 238 295 248 250 278 C205 248 140 238 95 258 Z"
          fill="#FFFFFF"
          opacity="0.9"
        />
      </g>

      {/* Academic Tower & Graduation Cap in Center (Gold #C7A24A) */}
      <g id="academic-tower-and-cap">
        {/* Tower Spire Base */}
        <path
          d="M232 270 L234 160 L242 160 L245 140 L255 140 L258 160 L266 160 L268 270 Z"
          fill="#C7A24A"
        />
        {/* Tower Arch Windows */}
        <rect x="240" y="170" width="6" height="14" rx="3" fill="#063E35" />
        <rect x="254" y="170" width="6" height="14" rx="3" fill="#063E35" />

        {/* Graduation Cap Top (White & Gold) */}
        <path
          d="M250 115 L310 140 L250 162 L190 140 Z"
          fill="#FFFFFF"
          stroke="#C7A24A"
          strokeWidth="3"
        />
        {/* Cap Base Ring */}
        <path
          d="M225 148 C225 158 275 158 275 148 L270 155 C270 162 230 162 230 155 Z"
          fill="#FFFFFF"
        />
        {/* Cap Tassel */}
        <path
          d="M210 148 L202 175"
          stroke="#C7A24A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="202" cy="177" r="3" fill="#C7A24A" />
      </g>

      {/* Typography: "سند" in bold white Arabic style */}
      <g id="sanad-arabic-text" fill="#FFFFFF">
        {/* Seen, Nun, Dal letterform representation */}
        <path
          d="M102 360 C102 335 125 315 145 315 C165 315 178 330 190 330 C202 330 215 315 235 315 C255 315 270 330 282 330 C295 330 310 315 330 315 L390 315 C398 315 402 320 402 328 L402 355 C402 365 390 365 385 365 L335 365 C320 365 310 375 295 375 C280 375 270 365 255 365 C240 365 230 375 215 375 C200 375 190 365 175 365 L120 365 C110 365 102 372 102 360 Z"
          fill="#FFFFFF"
        />
        {/* Elegant "سند" Calligraphy Block */}
        <text
          x="250"
          y="360"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="72"
          fontWeight="bold"
          fontFamily="'Readex Pro', 'IBM Plex Sans Arabic', sans-serif"
          letterSpacing="-1px"
        >
          سند
        </text>

        {/* Gold Dot above "سند" */}
        <circle cx="282" cy="290" r="14" fill="#C7A24A" />
      </g>

      {/* Subtitle: "للخدمات الطلابية" in Gold */}
      <text
        x="250"
        y="415"
        textAnchor="middle"
        fill="#C7A24A"
        fontSize="34"
        fontWeight="600"
        fontFamily="'IBM Plex Sans Arabic', sans-serif"
        letterSpacing="1px"
      >
        للخدمات الطلابية
      </text>
    </svg>
  );

  if (variant === 'full' || variant === 'symbol') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <Emblem />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <Emblem width={iconSize} height={iconSize} />
      <div className="flex flex-col text-right">
        <div className="flex items-center gap-1.5">
          <span className="font-bold tracking-tight text-[#063E35] dark:text-white text-xl md:text-2xl font-heading">
            سَنَد
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C7A24A] inline-block" />
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#063E35]/10 text-[#063E35] border border-[#063E35]/20">
            SANAD
          </span>
        </div>
        {showSubtitle && (
          <span className="text-xs font-medium text-[#C7A24A] tracking-wide font-sans">
            للخدمات الطلابية والأكاديمية
          </span>
        )}
      </div>
    </div>
  );
};
