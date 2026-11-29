import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

let activeLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return activeLenis;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function smoothScrollToId(id: string, offset = -72): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (activeLenis && !prefersReducedMotion()) {
    activeLenis.scrollTo(el, { offset, duration: 0.9 });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

export function scrollToTop(): void {
  if (activeLenis && !prefersReducedMotion()) {
    activeLenis.scrollTo(0, { duration: 0.7 });
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

interface UseLenisSyncOptions {
  paused: boolean;
  scrollKey: string;
}

/**
 * Runs Lenis smooth scrolling cleanly via requestAnimationFrame across desktop & mobile.
 * Leaves native touch momentum intact (syncTouch: false).
 */
export function useLenisSync({ paused, scrollKey }: UseLenisSyncOptions): void {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });

    activeLenis = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!activeLenis) return;
    if (paused) {
      activeLenis.stop();
    } else {
      activeLenis.start();
    }
  }, [paused]);

  useEffect(() => {
    if (activeLenis) {
      activeLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [scrollKey]);
}

export { gsap, useGSAP };
