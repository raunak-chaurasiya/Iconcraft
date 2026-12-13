import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';

function Boom({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) throw new Error('boom');
  return <div>Recovered view</div>;
}

describe('ErrorBoundary', () => {
  it('catches section errors and allows retry recovery', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    let shouldThrow = true;

    const Wrapper = () => <Boom shouldThrow={shouldThrow} />;
    const { rerender } = render(
      <ErrorBoundary sectionName="Catalog">
        <Wrapper />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Failed to render Catalog.');

    shouldThrow = false;
    rerender(
      <ErrorBoundary sectionName="Catalog">
        <Boom shouldThrow={false} />
      </ErrorBoundary>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByText('Recovered view')).toBeInTheDocument();

    spy.mockRestore();
  });
});
