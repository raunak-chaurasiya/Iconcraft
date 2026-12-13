import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { ConsentBanner } from './ConsentBanner';
import { useStudioStore } from '../../store/useStudioStore';

describe('ConsentBanner', () => {
  beforeEach(() => {
    useStudioStore.setState({ analyticsConsent: 'unset' });
  });

  it('persists opt-in acceptance and hides banner', () => {
    render(<ConsentBanner />);
    fireEvent.click(screen.getByRole('button', { name: 'Accept' }));
    expect(useStudioStore.getState().analyticsConsent).toBe('granted');
    expect(screen.queryByRole('complementary', { name: 'Analytics consent' })).toBeNull();
  });

  it('persists opt-out decline and hides banner', () => {
    render(<ConsentBanner />);
    fireEvent.click(screen.getByRole('button', { name: 'Decline' }));
    expect(useStudioStore.getState().analyticsConsent).toBe('denied');
    expect(screen.queryByRole('complementary', { name: 'Analytics consent' })).toBeNull();
  });
});
