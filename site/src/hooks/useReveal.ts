import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.01,
) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState<boolean>(
    () =>
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    if (visible) {
      return;
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px 100px 0px' },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, visible]);

  return { ref, visible };
}
