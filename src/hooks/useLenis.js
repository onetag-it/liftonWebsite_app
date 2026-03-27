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
}
