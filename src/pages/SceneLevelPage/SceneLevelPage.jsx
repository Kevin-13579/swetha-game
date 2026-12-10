import React, { useEffect, useState } from 'react';
import { Check, Home, Lightbulb, Sparkles } from 'lucide-react';
import CustomPhotoFrame from '../../components/CustomPhotoFrame/CustomPhotoFrame';
import MemoryInspectModal from '../../components/MemoryInspectModal/MemoryInspectModal';
import RoomTransitionOverlay from '../../components/RoomTransitionOverlay/RoomTransitionOverlay';
import { CUSTOM_PHOTO_SLOTS } from '../../data/scenesData';
import './SceneLevelPage.css';

/**
 * SceneLevelPage
 * --------------
 * Interactive level page for Scenes 1 through 10.
 * - Renders the full room PNG (`full image/{n}.png`) in a locked 16:9 stage
 * - Overlays interactive clickable object hitboxes with hover highlights
 * - Opens <MemoryInspectModal /> on click (blurred backdrop, left close-up, right text)
 * - Tracks `X / Y found` progress and offers an optional gentle Hint glow
 * - Integrates dedicated Custom Photo Slots on Scene 4 and Scene 10
 * - Triggers <RoomTransitionOverlay /> once all objects in the room are uncovered
 */
export default function SceneLevelPage({
  scene,
  totalScenes,
  nextSceneImage,
  onAdvanceScene,
  onReturnHome,
}) {
  const [foundIds, setFoundIds] = useState([]);
  const [activeObjectId, setActiveObjectId] = useState(null);
  const [showTransition, setShowTransition] = useState(false);
  const [hintActive, setHintActive] = useState(false);

  // Reset per-room state whenever the player enters a new scene
  useEffect(() => {
    setFoundIds([]);
    setActiveObjectId(null);
    setShowTransition(false);
    setHintActive(false);
  }, [scene.id]);

  // Preload the next scene's full background image smoothly in the background
  useEffect(() => {
    if (!nextSceneImage) return;
    const img = new Image();
    img.src = nextSceneImage;
  }, [nextSceneImage]);

  // Auto-turn off the gentle hint highlight after 2.6 seconds
  useEffect(() => {
    if (!hintActive) return;
    const timer = window.setTimeout(() => setHintActive(false), 2600);
    return () => window.clearTimeout(timer);
  }, [hintActive]);

  const activeObject = scene.objects.find((obj) => obj.id === activeObjectId) || null;
  const foundSet = new Set(foundIds);
  const foundCount = foundIds.length;
  const totalCount = scene.objects.length;
  const customPhotoConfig = scene.customPhotoSlotKey
    ? CUSTOM_PHOTO_SLOTS[scene.customPhotoSlotKey]
    : null;

  const handleObjectClick = (objectId) => {
    setHintActive(false);
    setFoundIds((prev) => (prev.includes(objectId) ? prev : [...prev, objectId]));
    setActiveObjectId(objectId);
  };

  const handleCloseModal = () => {
    setActiveObjectId(null);
    if (foundIds.length >= totalCount) {
      setShowTransition(true);
    }
  };

  return (
    <div className="scene-level-page">
      {/* Top HUD Bar */}
      <header className="scene-hud">
        <div className="scene-hud__left">
          <button
            type="button"
            className="scene-hud__home-btn"
            onClick={onReturnHome}
            title="Return to Landing Page"
          >
            <Home size={16} aria-hidden="true" />
            <span>Home</span>
          </button>

          <div className="scene-hud__titles">
            <span className="scene-hud__chapter">
              Scene {scene.number} of {totalScenes}
            </span>
            <h1 className="scene-hud__title">{scene.title}</h1>
          </div>
        </div>

        <div className="scene-hud__right">
          <div className="scene-hud__progress" aria-live="polite">
            <span className="scene-hud__progress-text">
              {foundCount} / {totalCount} found
            </span>
            <div className="scene-hud__dots" aria-hidden="true">
              {scene.objects.map((obj) => (
                <span
                  key={obj.id}
                  className={`scene-hud__dot ${foundSet.has(obj.id) ? 'is-found' : ''}`}
                  title={obj.label}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            className={`scene-hud__hint-btn ${hintActive ? 'is-active' : ''}`}
            onClick={() => setHintActive(true)}
            disabled={foundCount >= totalCount}
            title="Highlight remaining objects gently"
          >
            <Lightbulb size={16} aria-hidden="true" />
            <span>Hint</span>
          </button>
        </div>
      </header>

      {/* Main Interactive Room Stage */}
      <main className="scene-workspace">
        <div className="scene-stage-shell">
          <div className="scene-stage">
            <img
              src={scene.fullImage}
              alt={`Scene ${scene.number}: ${scene.title}`}
              className="scene-stage__bg"
              draggable="false"
            />

            {/* Interactive Object Hitboxes */}
            {scene.objects.map((obj) => {
              const isFound = foundSet.has(obj.id);
              const showHintPulse = hintActive && !isFound;
              return (
                <button
                  key={obj.id}
                  type="button"
                  className={`scene-hotspot ${isFound ? 'is-found' : ''} ${
                    showHintPulse ? 'is-hinted' : ''
                  }`}
                  style={{
                    left: `${obj.hitbox.left}%`,
                    top: `${obj.hitbox.top}%`,
                    width: `${obj.hitbox.width}%`,
                    height: `${obj.hitbox.height}%`,
                  }}
                  onClick={() => handleObjectClick(obj.id)}
                  aria-label={`Inspect ${obj.label}${isFound ? ' (already found)' : ''}`}
                >
                  <span className="scene-hotspot__ring" aria-hidden="true" />
                  <span className="scene-hotspot__badge" aria-hidden="true">
                    {isFound ? <Check size={12} strokeWidth={2.8} /> : null}
                  </span>
                  <span className="scene-hotspot__tooltip">{obj.label}</span>
                </button>
              );
            })}
          </div>

          <p className="scene-stage-subtitle">{scene.subtitle}</p>
        </div>

        {/* Dedicated Custom Photo Slot Sidebar / Drawer for Scene 4 and Scene 10 */}
        {customPhotoConfig ? (
          <aside
            className="scene-photo-slot-card"
            aria-label={`Custom photo memory for Scene ${scene.number}`}
          >
            <div className="scene-photo-slot-card__header">
              <Sparkles size={14} aria-hidden="true" />
              <span>Room {scene.number} Keepsake Slot</span>
            </div>
            <CustomPhotoFrame
              src={customPhotoConfig.src}
              alt={customPhotoConfig.alt}
              caption={customPhotoConfig.caption}
              slotLabel={customPhotoConfig.slotLabel}
              slotHint={customPhotoConfig.slotHint}
              variant={customPhotoConfig.variant}
            />
          </aside>
        ) : null}
      </main>

      {/* Close-up Object Inspection Modal */}
      {activeObject ? (
        <MemoryInspectModal
          sceneNumber={scene.number}
          sceneTitle={scene.title}
          objectItem={activeObject}
          foundCount={foundCount}
          totalCount={totalCount}
          onClose={handleCloseModal}
        />
      ) : null}

      {/* Black Fade Room Overview Transition */}
      {showTransition ? (
        <RoomTransitionOverlay
          sceneNumber={scene.number}
          sceneTitle={scene.title}
          overviewMessage={scene.overviewMessage}
          isFinalScene={scene.number === totalScenes}
          onContinue={onAdvanceScene}
        />
      ) : null}
    </div>
  );
}
