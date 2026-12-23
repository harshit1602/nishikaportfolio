/** Shared between the opening animation and the particle scene, which waits for its cue. Read every frame, so no React state. */
export const opening = {
  /** The particle scene has drawn its first frames. */
  ready: false,
  /** The sheet has started to break apart, so the particles can form. */
  revealed: false,
  /** Set after the first showing, so coming back from a project page goes straight to Home. A refresh plays it again. */
  played: false,
};
