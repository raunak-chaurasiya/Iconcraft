import { createRef } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ClickSpark, { type ClickSparkHandle } from './ClickSpark';

describe('ClickSpark', () => {
  it('renders children and exposes imperative spark() handle', () => {
    const ref = createRef<ClickSparkHandle>();
    const { container } = render(
      <ClickSpark ref={ref} sparkColor="#121212" sparkCount={6}>
        <button type="button">Trigger</button>
      </ClickSpark>
    );

    expect(screen.getByRole('button', { name: 'Trigger' })).toBeInTheDocument();
    expect(() => ref.current?.spark(50, 50)).not.toThrow();
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'Trigger' }))).not.toThrow();
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
