import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

/** Iconcraft signature mark matching public/favicon.svg. */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 24, className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <g className="fill-[#121212] dark:fill-[#F5F5F5] transition-colors">
        <rect x="3" y="4.5" width="7.5" height="7.5" rx="1.8" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8" />
        <rect x="12" y="13.5" width="7.5" height="7.5" rx="1.8" />
      </g>
      <rect
        x="12.875"
        y="5.375"
        width="5.75"
        height="5.75"
        rx="1.2"
        strokeWidth="1.75"
        transform="translate(0.9 -0.9) rotate(45 15.75 8.25)"
        className="stroke-[#121212] dark:stroke-[#F5F5F5] transition-colors"
      />
    </svg>
  );
};
