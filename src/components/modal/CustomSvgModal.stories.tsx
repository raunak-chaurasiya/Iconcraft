import type { Meta, StoryObj } from '@storybook/react-vite';
import { CustomSvgModal } from './CustomSvgModal';
import { useStudioStore } from '../../store/useStudioStore';

const meta: Meta<typeof CustomSvgModal> = {
  title: 'Modals/CustomSvgModal',
  component: CustomSvgModal,
  decorators: [
    (Story) => {
      useStudioStore.setState({ isUploadModalOpen: true });
      return (
        <div className="min-h-[540px]">
          <Story />
        </div>
      );
    },
  ],
};

export default meta;
type Story = StoryObj<typeof CustomSvgModal>;

export const Open: Story = {};
