
import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

const iconDefaultProps = {
  strokeWidth: 2,
  width: 24,
  height: 24,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Download: React.FC<IconProps> = ({ size, className }) => (
  <svg {...iconDefaultProps} width={size || iconDefaultProps.width} height={size || iconDefaultProps.height} viewBox="0 0 24 24" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const Grid3x3: React.FC<IconProps> = ({ size, className }) => (
  <svg {...iconDefaultProps} width={size || iconDefaultProps.width} height={size || iconDefaultProps.height} viewBox="0 0 24 24" className={className}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="M3 15h18" />
    <path d="M9 3v18" />
    <path d="M15 3v18" />
  </svg>
);

export const Smartphone: React.FC<IconProps> = ({ size, className }) => (
  <svg {...iconDefaultProps} width={size || iconDefaultProps.width} height={size || iconDefaultProps.height} viewBox="0 0 24 24" className={className}>
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);

export const Monitor: React.FC<IconProps> = ({ size, className }) => (
  <svg {...iconDefaultProps} width={size || iconDefaultProps.width} height={size || iconDefaultProps.height} viewBox="0 0 24 24" className={className}>
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

export const Tablet: React.FC<IconProps> = ({ size, className }) => (
  <svg {...iconDefaultProps} width={size || iconDefaultProps.width} height={size || iconDefaultProps.height} viewBox="0 0 24 24" className={className}>
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);
