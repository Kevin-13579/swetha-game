import React, { useEffect, useState } from 'react';
import LandingPage from './pages/LandingPage/LandingPage';
import SceneLevelPage from './pages/SceneLevelPage/SceneLevelPage';
import PostCreditsPage from './pages/PostCreditsPage/PostCreditsPage';
import { PRE_CREDITS_CUE_DURATION_MS } from './config/gameConfig';
import { SCENES_DATA } from './data/scenesData';
import './App.css';

/**
 * Root Application State Machine
 * ------------------------------
 * Linear structured progression:
 *   'landing' -> 'pre-credits' (3s "Click objects to reveal" cue)
 *   -> 'playing' (Scene 1 -> Scene 10) -> 'post-credits' (Ending Letter & Credits)
 */
export default function App() {
  const [stage, setStage] = useState('landing');
  const [sceneIndex, setSceneIndex] = useState(0);

  // Preload Scene 1 background while on pre-credits cue
  useEffect(() => {
    if (stage !== 'pre-credits') return;

    const preload = new Image();
    preload.src = SCENES_DATA[0].fullImage;

    const timer = window.setTimeout(() => {
      setSceneIndex(0);
      setStage('playing');
    }, PRE_CREDITS_CUE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [stage]);

  const handleStartGame = () => {
    setSceneIndex(0);
    setStage('pre-credits');
  };

  const handleAdvanceScene = () => {
    if (sceneIndex + 1 < SCENES_DATA.length) {
      setSceneIndex((prev) => prev + 1);
    } else {
      setStage('post-credits');
    }
  };

  const handleReplay = () => {
    setSceneIndex(0);
    setStage('pre-credits');
  };

  const handleReturnHome = () => {
    setSceneIndex(0);
    setStage('landing');
  };

  if (stage === 'landing') {
    return <LandingPage onStartGame={handleStartGame} />;
  }

  if (stage === 'pre-credits') {
    return (
      <div
        className="pre-credits-cue"
        role="status"
        aria-live="polite"
        onClick={() => {
          setSceneIndex(0);
          setStage('playing');
        }}
      >
        <div className="pre-credits-cue__inner">
          <span className="pre-credits-cue__kicker">Chapter 1 Awaits</span>
          <h2 className="pre-credits-cue__headline">Click objects to reveal</h2>
          <p className="pre-credits-cue__sub">
            Uncover every quiet memory hidden inside each room.
          </p>
        </div>
      </div>
    );
  }

  if (stage === 'post-credits') {
    return (
      <PostCreditsPage onReplay={handleReplay} onReturnHome={handleReturnHome} />
    );
  }

  const currentScene = SCENES_DATA[sceneIndex];
  const nextScene = SCENES_DATA[sceneIndex + 1] || null;

  return (
    <SceneLevelPage
      scene={currentScene}
      totalScenes={SCENES_DATA.length}
      nextSceneImage={nextScene ? nextScene.fullImage : null}
      onAdvanceScene={handleAdvanceScene}
      onReturnHome={handleReturnHome}
    />
  );
}
