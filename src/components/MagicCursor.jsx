import { useEffect, useRef, useState } from 'react';

export default function MagicCursor({ enabled }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    const onMove = (e) => {
      const transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (dotRef.current) dotRef.current.style.transform = transform;
      if (ringRef.current) ringRef.current.style.transform = transform;
    };

    const onOver = (e) => {
      const interactive = e.target.closest('a, button, input, textarea, [role="tab"]');
      setIsHovering(Boolean(interactive));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`magic-cursor-ring${isHovering ? ' is-hovering' : ''}`}
        aria-hidden="true"
      />
      <div ref={dotRef} className="magic-cursor-dot" aria-hidden="true" />
    </>
  );
}
