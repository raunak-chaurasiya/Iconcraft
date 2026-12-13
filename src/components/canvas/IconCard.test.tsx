import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { IconCard } from './IconCard';
import { useStudioStore } from '../../store/useStudioStore';
import type { StandardIconItem } from '../../types';

const sampleIcon: StandardIconItem = {
  id: 'arrow-right',
  name: 'Arrow Right',
  componentName: 'ArrowRight',
  category: 'arrows',
  tags: ['arrow'],
  isCustom: false,
  nodes: [['path', { d: 'M5 12h14' }]],
};

describe('IconCard', () => {
  beforeEach(() => {
    useStudioStore.setState({
      selectedIcon: null,
      inspectedIcon: null,
      trayIcons: [],
      toast: null,
    });
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });
  });

  it('opens inspect modal on click and toggles tray on shift+click', () => {
    render(<IconCard icon={sampleIcon} />);

    const inspectBtn = screen.getByRole('button', { name: 'Inspect Arrow Right icon' });
    fireEvent.click(inspectBtn);
    expect(useStudioStore.getState().inspectedIcon?.id).toBe('arrow-right');

    fireEvent.click(inspectBtn, { shiftKey: true });
    expect(useStudioStore.getState().trayIcons).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Remove Arrow Right from tray' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('updates accessible aria-label when quick-copy succeeds', async () => {
    render(<IconCard icon={sampleIcon} />);

    const copyBtn = screen.getByRole('button', { name: 'Copy Arrow Right code' });
    fireEvent.click(copyBtn);

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: 'Arrow Right code copied' })
      ).toBeInTheDocument();
    });
  });
});
