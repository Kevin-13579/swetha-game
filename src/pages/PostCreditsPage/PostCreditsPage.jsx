import React from 'react';
import { Heart, RotateCcw, Home, Sparkles } from 'lucide-react';
import CustomPhotoFrame from '../../components/CustomPhotoFrame/CustomPhotoFrame';
import {
  CUSTOM_PHOTO_SLOTS,
  ENDING_LETTER_DATA,
  POST_CREDITS_CARDS,
} from '../../data/scenesData';
import './PostCreditsPage.css';

/**
 * PostCreditsPage
 * ---------------
 * Ending screen presented after completing Scene 10:
 * - Left/Top: Dedicated final letter written cleanly on warm stationery
 * - Right: Dedicated locked-aspect-ratio <CustomPhotoFrame /> for attaching a keepsake photo
 * - Below: Animated Post-Credits cards + Replay & Home buttons
 */
export default function PostCreditsPage({ onReplay, onReturnHome }) {
  const endingPhoto = CUSTOM_PHOTO_SLOTS.ending;

  return (
    <div className="post-credits-page">
      <div className="post-credits-page__glow" aria-hidden="true" />

      <main className="post-credits-container">
        <header className="post-credits-header">
          <span className="post-credits-header__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            All 10 Rooms Completed
          </span>
          <h1 className="post-credits-header__title">A Letter For Forever</h1>
        </header>

        {/* Final Letter + Dedicated Custom Photo Slot */}
        <section
          className="ending-letter-layout"
          aria-label="Final letter and keepsake photograph"
        >
          <article className="ending-letter-paper">
            <span className="ending-letter-paper__date">
              {ENDING_LETTER_DATA.dateLabel}
            </span>
            <h2 className="ending-letter-paper__salutation">
              {ENDING_LETTER_DATA.salutation}
            </h2>

            <div className="ending-letter-paper__body">
              {ENDING_LETTER_DATA.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <footer className="ending-letter-paper__footer">
              <span>{ENDING_LETTER_DATA.signOff}</span>
              <strong>{ENDING_LETTER_DATA.signature}</strong>
            </footer>
          </article>

          <div className="ending-photo-column">
            <CustomPhotoFrame
              src={endingPhoto.src}
              alt={endingPhoto.alt}
              caption={endingPhoto.caption}
              slotLabel={endingPhoto.slotLabel}
              slotHint={endingPhoto.slotHint}
              variant={endingPhoto.variant}
              className="ending-photo-column__frame"
            />
          </div>
        </section>

        {/* Post-Credits Cards */}
        <section className="credits-roll" aria-label="Story credits">
          <div className="credits-roll__divider">
            <Heart size={16} aria-hidden="true" />
            <span>Post-Credits</span>
            <Heart size={16} aria-hidden="true" />
          </div>

          <div className="credits-roll__grid">
            {POST_CREDITS_CARDS.map((card, index) => (
              <div
                key={card.label}
                className="credits-card"
                style={{ animationDelay: `${0.15 + index * 0.14}s` }}
              >
                <span className="credits-card__label">{card.label}</span>
                <span className="credits-card__value">{card.value}</span>
              </div>
            ))}
          </div>

          <div className="credits-actions">
            <button
              type="button"
              className="credits-btn credits-btn--replay"
              onClick={onReplay}
            >
              <RotateCcw size={17} aria-hidden="true" />
              <span>Play Again from Scene 1</span>
            </button>

            <button
              type="button"
              className="credits-btn credits-btn--home"
              onClick={onReturnHome}
            >
              <Home size={17} aria-hidden="true" />
              <span>Back to Title Screen</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
