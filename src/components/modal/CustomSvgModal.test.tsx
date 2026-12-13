import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { CustomSvgModal } from './CustomSvgModal';
import { useStudioStore } from '../../store/useStudioStore';

describe('CustomSvgModal', () => {
  beforeEach(() => {
    useStudioStore.setState({
      isUploadModalOpen: true,
      customIcons: [],
      toast: null,
    });
  });

  it('shows live normalized preview before adding and imports pasted SVG', () => {
    render(<CustomSvgModal />);

    const nameInput = screen.getByLabelText('Icon Name (PascalCase)');
    const markupInput = screen.getByLabelText(
      'Paste SVG Code (From Figma, Illustrator, or raw file)'
    );

    fireEvent.change(nameInput, { target: { value: 'StarBadge' } });
    fireEvent.change(markupInput, {
      target: { value: '<svg viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" /></svg>' },
    });

    expect(screen.getByText('Live normalized preview')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Normalize & Add' }));

    const state = useStudioStore.getState();
    expect(state.customIcons).toHaveLength(1);
    expect(state.customIcons[0].componentName).toBe('StarBadgeIcon');
    expect(state.isUploadModalOpen).toBe(false);
  });

  it('supports batch .svg file upload via file input', async () => {
    const { container } = render(<CustomSvgModal />);
    const fileInput = container.querySelector('#custom-svg-file-input') as HTMLInputElement;

    const fileA = new File(['<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>'], 'dot.svg', {
      type: 'image/svg+xml',
    });
    const fileB = new File(['<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16"/></svg>'], 'box.svg', {
      type: 'image/svg+xml',
    });
    Object.defineProperty(fileA, 'text', {
      value: () => Promise.resolve('<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>'),
    });
    Object.defineProperty(fileB, 'text', {
      value: () => Promise.resolve('<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16"/></svg>'),
    });

    fireEvent.change(fileInput, { target: { files: [fileA, fileB] } });

    await waitFor(() => {
      expect(screen.getByText('Batch queue (2 ready)')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Normalize & Add 2' }));
    expect(useStudioStore.getState().customIcons).toHaveLength(2);
  });
});
