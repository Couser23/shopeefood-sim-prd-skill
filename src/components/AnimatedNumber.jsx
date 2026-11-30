import { useEffect, useRef, useState } from 'react';
import { formatRupiah } from '../utils/format';

/**
 * Smoothly animates Rupiah values whenever the target number changes,
 * giving immediate visual feedback when vouchers or quantities update.
 */
export default function AnimatedNumber({ value, prefix = '', className = '' }) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousRef = useRef(value);

  useEffect(() => {
    const startValue = previousRef.current;
    const endValue = value;
    if (startValue === endValue) return;

    const duration = 320;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startValue + (endValue - startValue) * eased);
      setDisplayValue(next);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        previousRef.current = endValue;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span className={className}>
      {prefix}
      {formatRupiah(displayValue)}
    </span>
  );
}
