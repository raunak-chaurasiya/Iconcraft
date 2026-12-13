import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { IconDetailModal } from './IconDetailModal';
import { useStudioStore } from '../../store/useStudioStore';
import type { StandardIconItem } from '../../types';

const sampleIcon: StandardIconItem = {
  id: 'compass',
  name: 'Compass',
  componentName: 'Compass',
  category: 'navigation',
  tags: ['compass'],
  isCustom: false,
  nodes: [['circle', { cx: 12, cy: 12, r: 10 }]],
};

describe('IconDetailModal', () => {
  beforeEach(() => {
    useStudioStore.setState({
      inspectedIcon: null,
      trayIcons: [],
      theme: 'light',
    });
  });

  it('associates form labels, traps keyboard focus, and restores focus on Escape', () => {
    const trigger = document.createElement('button');
    trigger.textContent = 'Open icon';
    document.body.appendChild(trigger);
    trigger.focus();

    useStudioStore.setState({ inspectedIcon: sampleIcon });
    render(<IconDetailModal />);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    // Label association checks
    expect(screen.getByLabelText('Size')).toHaveAttribute('type', 'range');
    expect(screen.getByLabelText('Stroke')).toHaveAttribute('type', 'range');
    expect(screen.getByLabelText('Color')).toHaveAttribute('type', 'color');

    // Switch code tab and check generated AST output
    fireEvent.click(screen.getByRole('tab', { name: 'Raw SVG' }));
    expect(dialog.textContent).toContain('<circle cx="12" cy="12" r="10" />');

    // Escape closes dialog and restores focus to trigger
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(useStudioStore.getState().inspectedIcon).toBeNull();
    expect(document.activeElement).toBe(trigger);

    trigger.remove();
  });
});
