import { useState } from 'react';

/**
 * Lightweight food thumbnail with real photo loading + graceful SVG/emoji fallback
 * so thumbnails always look crisp both online and offline.
 */
export default function FoodThumbnail({
  src,
  alt,
  emoji,
  fallbackBg = '#FFF5F2',
  className = 'h-16 w-16 rounded-xl',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden shadow-inner ${className}`}
        style={{ backgroundColor: fallbackBg }}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 80 80"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          aria-hidden="true"
        >
          <circle cx="64" cy="16" r="22" fill="#EE4D2D" />
          <circle cx="14" cy="68" r="18" fill="#F59E0B" />
        </svg>
        <span className="relative text-2xl">{emoji || '🍽️'}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      />
    </div>
  );
}
