// True if the device, or Ease of access, asks for less movement
export const reducedMotion = () =>
  !!document.querySelector(".hm.reduce-motion") ||
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
