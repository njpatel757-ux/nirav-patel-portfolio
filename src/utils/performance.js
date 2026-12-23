export const ANIMATION_CONFIG = {
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  fast: 0.3,
  normal: 0.5,
  observerOptions: {
    threshold: 0.1,
    rootMargin: '50px'
  }
};
