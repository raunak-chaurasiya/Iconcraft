import { forwardRef } from 'react';
import { HelpCircle, icons, type LucideIcon } from 'lucide-react';
import type { IconProps } from './types';

export * from './types';
export * from './createIcon';

// Re-export all 2,000+ icons from the core library
export * from 'lucide-react';

export type IconName = keyof typeof icons;

export interface DynamicIconProps extends IconProps {
  name: IconName | (string & {});
}

const ICON_REGISTRY: Readonly<Record<string, LucideIcon>> = icons;

/**
 * Dynamic Icon component for rendering any icon by string name
 * e.g. <Icon name="Home" size={24} strokeWidth={1.5} />
 */
export const Icon = forwardRef<SVGSVGElement, DynamicIconProps>(
  ({ name, size = 24, strokeWidth = 2, color = 'currentColor', ...props }, ref) => {
    const Component = Object.prototype.hasOwnProperty.call(ICON_REGISTRY, name)
      ? ICON_REGISTRY[name]
      : HelpCircle;
    return <Component ref={ref} size={size} strokeWidth={strokeWidth} color={color} {...props} />;
  }
);

Icon.displayName = 'Icon';
