import React from 'react';
import './CustomPhotoFrame.css';

/**
 * CustomPhotoFrame
 * ----------------
 * Reusable locked-aspect-ratio photo frame (`object-fit: cover`) built for
 * personal photos in Scene 4, Scene 10, and the Post-Credits Ending Letter.
 *
 * How to attach your own photo later:
 * 1. Place your image inside `public/assets/custom-photos/` (e.g. `scene-4-memory.jpg`).
 * 2. Update the corresponding `src` field in `src/data/scenesData.js` (look for
 *    `CUSTOM_PHOTO_SLOTS`).
 * 3. The frame locks its width/height & `object-fit: cover`, so any photo ratio
 *    crops cleanly without breaking layout.
 */
export default function CustomPhotoFrame({
  src,
  alt = 'Memory snapshot',
  caption = '',
  slotLabel = 'Attach custom photo',
  slotHint = 'Drop image into public/assets/custom-photos/',
  variant = 'polaroid', // 'polaroid' | 'portrait' | 'landscape'
  className = '',
  onClick,
}) {
  const hasPhoto = Boolean(src && src.trim());
  const Tag = onClick ? 'button' : 'figure';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={`custom-photo-frame custom-photo-frame--${variant} ${
        hasPhoto ? 'is-filled' : 'is-placeholder'
      } ${onClick ? 'is-interactive' : ''} ${className}`.trim()}
      onClick={onClick}
      aria-label={onClick ? `${alt} — inspect memory` : undefined}
    >
      <div className="custom-photo-frame__viewport">
        {hasPhoto ? (
          <img
            src={src}
            alt={alt}
            className="custom-photo-frame__img"
            loading="lazy"
          />
        ) : (
          <div className="custom-photo-frame__empty">
            <div className="custom-photo-frame__camera-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 8a2 2 0 0 1 2-2h2.2l1.2-2h5.2l1.2 2H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
                <circle cx="12" cy="12.5" r="3.2" />
              </svg>
            </div>
            <span className="custom-photo-frame__slot-title">{slotLabel}</span>
            <span className="custom-photo-frame__slot-hint">{slotHint}</span>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="custom-photo-frame__caption">{caption}</figcaption>
      ) : null}
    </Tag>
  );
}
