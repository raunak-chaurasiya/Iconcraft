import { useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type Lenis from 'lenis';
import { useLenis } from 'lenis/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP, useLenis };

let activeLenis: Lenis | null = null;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function smoothScrollToId(id: string, offset = -72): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = prefersReducedMotion();

  if (activeLenis) {
    activeLenis.scrollTo(el, { offset, immediate: reduced });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: reduced ? 'auto' : 'smooth',
  });
}

export function scrollToTop(): void {
  const reduced = prefersReducedMotion();

  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: reduced });
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: reduced ? 'auto' : 'smooth',
  });
}

interface UseLenisSyncOptions {
  paused: boolean;
  scrollKey: string;
}

/**
 * Keeps Lenis synced with GSAP ScrollTrigger, freezes scrolling while modals
 * are open, and resets/refreshes scroll state on route transitions.
 */
export function useLenisSync({ paused, scrollKey }: UseLenisSyncOptions): void {
  const handleLenisScroll = useCallback(() => {
    ScrollTrigger.update();
  }, []);

  const lenis = useLenis(handleLenisScroll);

  useEffect(() => {
    activeLenis = lenis ?? null;
    return () => {
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, [lenis]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (paused) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [paused, lenis]);

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    ScrollTrigger.refresh();
  }, [scrollKey, lenis]);
}
