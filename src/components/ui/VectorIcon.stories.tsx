import type { Meta, StoryObj } from '@storybook/react-vite';
import { VectorIcon } from './VectorIcon';
import type { CustomIconItem, StandardIconItem } from '../../types';

const standardIcon: StandardIconItem = {
  id: 'compass',
  name: 'Compass',
  componentName: 'Compass',
  category: 'navigation',
  tags: ['compass', 'navigation'],
  isCustom: false,
  nodes: [
    ['circle', { cx: 12, cy: 12, r: 10 }],
    ['polygon', { points: '16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' }],
  ],
};

const customIcon: CustomIconItem = {
  id: 'custom-star',
  name: 'CustomStar',
  componentName: 'CustomStarIcon',
  category: 'custom',
  tags: ['custom'],
  isCustom: true,
  rawSvg: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />',
};

const meta: Meta<typeof VectorIcon> = {
  title: 'UI/VectorIcon',
  component: VectorIcon,
  args: {
    icon: standardIcon,
    size: 32,
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    color: 'currentColor',
  },
};

export default meta;
type Story = StoryObj<typeof VectorIcon>;

export const StandardLucideNode: Story = {};

export const CustomSanitizedSvg: Story = {
  args: {
    icon: customIcon,
    color: '#2563EB',
  },
};
