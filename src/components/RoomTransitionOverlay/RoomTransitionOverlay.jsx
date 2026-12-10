import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import './RoomTransitionOverlay.css';

/**
 * RoomTransitionOverlay
 * ---------------------
 * Smooth black-fade interlude displayed once all objects in the current room
 * have been found. Shows a concise memory overview for the completed room
 * before transitioning into the next scene (or Ending / Post-Credits after Scene 10).
 */
export default function RoomTransitionOverlay({
  sceneNumber,
  sceneTitle,
  overviewMessage,
  isFinalScene,
  onContinue,
  autoAdvanceMs = 4200,
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onContinue();
    }, autoAdvanceMs);
    return () => window.clearTimeout(timer);
  }, [onContinue, autoAdvanceMs]);

  return (
    <div
      className="room-transition-overlay"
      role="status"
      aria-live="polite"
      onClick={onContinue}
    >
      <div className="room-transition-overlay__content">
        <span className="room-transition-overlay__badge">
          Room {sceneNumber} Complete
        </span>
        <h2 className="room-transition-overlay__title">{sceneTitle}</h2>
        <p className="room-transition-overlay__overview">{overviewMessage}</p>

        <div className="room-transition-overlay__bar" aria-hidden="true">
          <div
            className="room-transition-overlay__bar-fill"
            style={{ animationDuration: `${autoAdvanceMs}ms` }}
          />
        </div>

        <button
          type="button"
          className="room-transition-overlay__next-btn"
          onClick={(e) => {
            e.stopPropagation();
            onContinue();
          }}
        >
          <span>
            {isFinalScene
              ? 'Read Final Letter'
              : `Continue to Scene ${sceneNumber + 1}`}
          </span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
