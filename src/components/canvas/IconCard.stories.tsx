import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconCard } from './IconCard';
import type { StandardIconItem } from '../../types';

const sampleIcon: StandardIconItem = {
  id: 'arrow-up-right',
  name: 'Arrow Up Right',
  componentName: 'ArrowUpRight',
  category: 'arrows',
  tags: ['arrow', 'external'],
  isCustom: false,
  nodes: [
    ['path', { d: 'M7 7h10v10' }],
    ['path', { d: 'M7 17 17 7' }],
  ],
};

const meta: Meta<typeof IconCard> = {
  title: 'Canvas/IconCard',
  component: IconCard,
  args: {
    icon: sampleIcon,
  },
  decorators: [
    (Story) => (
      <div className="w-28 p-2">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof IconCard>;

export const Default: Story = {};
