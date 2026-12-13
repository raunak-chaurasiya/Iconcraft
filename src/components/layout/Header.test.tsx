import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the npm package link pointing to iconcraft-icons', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const npmLink = screen.getByRole('link', { name: 'iconcraft-icons on npm' });
    expect(npmLink).toHaveAttribute('href', 'https://www.npmjs.com/package/iconcraft-icons');
    expect(npmLink).toHaveAttribute('target', '_blank');
  });
});
