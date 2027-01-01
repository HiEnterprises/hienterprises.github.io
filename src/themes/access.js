// The ease of access settings. These names match the app's accessibility.js
const KEY = "hiosAccessibility";

export const textSizes = [
  { value: "normal", label: "normal text", scale: 1 },
  { value: "large", label: "large text", scale: 1.15 },
  { value: "largest", label: "extra large text", scale: 1.3 },
];

const defaults = {
  highContrast: false,
  textSize: "normal",
  boldText: false,
  underlineLinks: false,
  reduceMotion: false,
};

export function loadAccess() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return defaults;
  }
}

export const saveAccess = (access) => localStorage.setItem(KEY, JSON.stringify(access));

export const textScale = (size) =>
  textSizes.find((option) => option.value === size)?.scale ?? 1;
