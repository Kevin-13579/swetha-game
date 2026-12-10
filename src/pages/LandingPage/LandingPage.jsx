import React from 'react';
import { Play, ArrowLeft, Sparkles } from 'lucide-react';
import {
  FALLBACK_REDIRECT_URL,
  GAME_SUBTITLE,
  GAME_TITLE,
} from '../../config/gameConfig';
import './LandingPage.css';

/**
 * LandingPage
 * -----------
 * Stylized game landing backdrop with left-aligned controls:
 * - "Start Game" -> triggers the 3-second "Click objects to reveal" cue then Scene 1
 * - "Back" -> cleanly redirects to configurable `FALLBACK_REDIRECT_URL`
 */
export default function LandingPage({ onStartGame }) {
  const handleBackClick = () => {
    window.location.assign("https://swetha-memories.vercel.app/");
  };

  return (
    <main className="landing-page">
      <div
        className="landing-page__backdrop"
        style={{ backgroundImage: "url('/assets/landing-scene.jpg')" }}
        aria-hidden="true"
      />
      <div className="landing-page__scrim" aria-hidden="true" />
      <div className="landing-page__motes" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <section className="landing-page__left-panel" aria-label="Game introduction">
        <div className="landing-page__eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          <span>10 Interactive Memory Rooms</span>
        </div>

        <h1 className="landing-page__title">{GAME_TITLE}</h1>
        <p className="landing-page__subtitle">{GAME_SUBTITLE}</p>

        <div className="landing-page__actions">
          <button
            type="button"
            className="landing-btn landing-btn--play"
            onClick={onStartGame}
          >
            <Play size={18} fill="currentColor" aria-hidden="true" />
            <span>Start Game</span>
          </button>

          <button
            type="button"
            className="landing-btn landing-btn--back"
            onClick={handleBackClick}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Back</span>
          </button>
        </div>

        <p className="landing-page__hint">
          Made by <em>Kevin</em> · Explore each room at your own pace
        </p>
      </section>
    </main>
  );
}
