import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';
import { useStudioStore } from '../../store/useStudioStore';

const meta: Meta<typeof Toast> = {
  title: 'Canvas/Toast',
  component: Toast,
  decorators: [
    (Story) => {
      useStudioStore.setState({
        toast: {
          id: 'story-toast',
          title: 'ArrowRight',
          codeSnippet: '<ArrowRight size={24} />',
        },
      });
      return (
        <div className="min-h-32 relative">
          <Story />
        </div>
      );
    },
  ],
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const CopiedNotification: Story = {};
