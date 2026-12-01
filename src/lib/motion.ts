import { useEffect } from 'react';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function smoothScrollToId(id: string, offset = -72): void {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

export function scrollToTop(): void {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

interface UseLenisSyncOptions {
  paused: boolean;
  scrollKey: string;
}

/**
 * Lightweight scroll synchronization: locks body overflow when modals are open
 * and resets scroll position on route transitions without a continuous RAF loop.
 */
export function useLenisSync({ paused, scrollKey }: UseLenisSyncOptions): void {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (paused) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [paused]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [scrollKey]);
}
