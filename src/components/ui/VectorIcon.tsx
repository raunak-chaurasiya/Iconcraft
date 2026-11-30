import React from 'react';
import * as LucideIcons from 'lucide-react';
import type { IconItem } from '../../types';

interface VectorIconProps {
  icon: IconItem;
  size: number;
  strokeWidth: number;
  strokeLinecap?: 'round' | 'butt' | 'square';
  color?: string;
}

const LUCIDE_MAP = LucideIcons as unknown as Record<string, React.ElementType>;

/** Renders either a sanitized custom SVG or the matching Lucide icon component. */
export const VectorIcon: React.FC<VectorIconProps> = ({
  icon,
  size,
  strokeWidth,
  strokeLinecap = 'round',
  color = 'currentColor',
}) => {
  if (icon.isCustom && icon.rawSvg) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeLinejoin="round"
        dangerouslySetInnerHTML={{ __html: icon.rawSvg }}
      />
    );
  }

  const IconComponent = LUCIDE_MAP[icon.componentName] || LucideIcons.HelpCircle;
  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      color={color}
    />
  );
};
