import React, { useEffect } from 'react';
import { ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import './MemoryInspectModal.css';

/**
 * MemoryInspectModal
 * ------------------
 * Opens when the player clicks an interactive object inside a scene.
 * - Blurs the room scene in the background
 * - Left side: close-up view of the clicked object PNG
 * - Right side: editorial story card displaying the exact memory wording
 * - Includes a prominent "Back" button (and Escape key support) to return
 */
export default function MemoryInspectModal({
  sceneNumber,
  sceneTitle,
  objectItem,
  foundCount,
  totalCount,
  onClose,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!objectItem) return null;

  const isRoomCompleteNow = foundCount >= totalCount;

  return (
    <div
      className="memory-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="memory-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="memory-modal-card">
        {/* Left: Isolated close-up view of the clicked object */}
        <div className="memory-modal-visual">
          <div className="memory-modal-visual__spotlight" aria-hidden="true" />
          <span className="memory-modal-visual__chip">
            <Sparkles size={14} aria-hidden="true" />
            Object Close-Up
          </span>
          <div className="memory-modal-visual__stage">
            <img
              src={objectItem.objectImage}
              alt={`${objectItem.label} close-up`}
              className="memory-modal-visual__img"
            />
          </div>
          <span className="memory-modal-visual__caption">{objectItem.label}</span>
        </div>

        {/* Right: Narrative memory wording card */}
        <div className="memory-modal-story">
          <header className="memory-modal-story__header">
            <span className="memory-modal-story__chapter">
              Scene {sceneNumber} · {sceneTitle}
            </span>
            <h2 id="memory-modal-title" className="memory-modal-story__title">
              {objectItem.label}
            </h2>
          </header>

          <div className="memory-modal-story__divider" aria-hidden="true" />

          <div className="memory-modal-story__body">
            <p className="memory-modal-story__text">{objectItem.wording}</p>
          </div>

          <footer className="memory-modal-story__footer">
            <div
              className={`memory-modal-story__progress ${
                isRoomCompleteNow ? 'is-complete' : ''
              }`}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>
                {foundCount} / {totalCount} memories uncovered
              </span>
            </div>

            <button
              type="button"
              className="memory-modal-back-btn"
              onClick={onClose}
              autoFocus
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span>Back</span>
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
