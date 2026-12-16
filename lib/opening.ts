/** Shared between the opening animation and the particle scene, which waits for its cue. Read every frame, so no React state. */
export const opening = {
  /** The particle scene has drawn its first frames. */
  ready: false,
  /** The sheet has started to break apart, so the particles can form. */
  revealed: false,
};
