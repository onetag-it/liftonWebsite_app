<<<<<<< HEAD
import Lenis from 'lenis';
import { useEffect, useRef } from 'react';

// Lightweight Lenis integration hook
export default function useLenis(options = {}) {
  const lenisRef = useRef(null);
  useEffect(() => {
    // eslint-disable-next-line new-cap
    lenisRef.current = new Lenis({ duration: 0.6, easing: t => t, ...options });
    let raf = null;
    const loop = (t) => {
      if (lenisRef.current) lenisRef.current.onFrame?.(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      lenisRef.current = null;
    };
  }, [options]);
  return lenisRef;
=======
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export function useLenis() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return lenisRef
>>>>>>> your-branch-dev-aman
}
