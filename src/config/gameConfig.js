/**
 * Global configuration for the 10-chapter storytelling game.
 *
 * Update `FALLBACK_REDIRECT_URL` to control where the "Back" button
 * on the Landing Page redirects the user. You can also set
 * `VITE_FALLBACK_REDIRECT_URL` in a `.env` file.
 */
export const FALLBACK_REDIRECT_URL =
  import.meta.env.VITE_FALLBACK_REDIRECT_URL || 'https://example.com';

/**
 * Duration (in milliseconds) of the pre-credits guide overlay
 * ("Click objects to reveal") shown right after clicking Play.
 */
export const PRE_CREDITS_CUE_DURATION_MS = 3000;

/**
 * Optional localStorage key to remember player progress if desired.
 * Kept lightweight; players start cleanly from Landing -> Scene 1.
 */
export const GAME_TITLE = 'Through Every Room';
export const GAME_SUBTITLE = 'Ten places, quiet details, and the moments that made us best friends.';
