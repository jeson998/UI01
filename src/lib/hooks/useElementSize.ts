import { useEffect, useRef, useState } from 'react';

export interface ElementSize {
  width: number;
  height: number;
}

/**
 * Tracks live element dimensions via ResizeObserver so parametric SVG cutout paths
 * (`<CutoutCard>`, `<NotchedHeroWell>`) stay mathematically crisp at any container size.
 */
export function useElementSize<T extends HTMLElement = HTMLDivElement>(
  fallback: ElementSize = { width: 0, height: 0 }
) {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState<ElementSize>(fallback);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize((prev) =>
        Math.abs(prev.width - rect.width) < 0.5 && Math.abs(prev.height - rect.height) < 0.5
          ? prev
          : { width: rect.width, height: rect.height }
      );
    };

    update();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      setSize((prev) =>
        Math.abs(prev.width - width) < 0.5 && Math.abs(prev.height - height) < 0.5
          ? prev
          : { width, height }
      );
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, size };
}
