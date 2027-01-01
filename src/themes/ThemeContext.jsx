// The theme someone has picked, kept on their device and in their HiAccount.
// It's saved in the same place as HiOSMobile's, so the two stay in sync
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "../account/AuthContext";
import { useAccountCopy } from "../account/useAccountCopy";
import { loadAccess, saveAccess, textScale } from "./access";
import { wallpaperUrl } from "./themeList";
import "./colours.css";

// These names and starting values match the app's. Change both or neither
const defaults = {
  backgroundEnabled: true,
  acrylicEnabled: true,
  glassTint: "off",
  glassTransparency: 35,
  glassBlur: 30,
  glassGrain: true,
  autoColor: true,
  wallpaperTheme: "default",
  genericColor: "default-light",
  darkModePref: "auto",
};

// The same names as the app
const syncKeys = {
  appearance: "hiosSyncEnabled",
  accessibility: "hiosSyncAccessibility",
};

const loadSyncs = () =>
  Object.fromEntries(
    Object.entries(syncKeys).map(([name, key]) => [
      name,
      localStorage.getItem(key) !== "false",
    ]),
  );

const storageKey = (name) =>
  name === "darkModePref"
    ? "hiosDarkModePreference"
    : `hios${name[0].toUpperCase()}${name.slice(1)}`;

function loadFromDevice() {
  const saved = {};
  for (const [name, normal] of Object.entries(defaults)) {
    const value = localStorage.getItem(storageKey(name));
    if (value === null) continue;
    if (typeof normal === "boolean") saved[name] = value === "true";
    else if (typeof normal === "number") saved[name] = Number(value) || 0;
    else saved[name] = value;
  }
  return { ...defaults, ...saved };
}

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const { currentUser } = useAuth();
  const [theme, setTheme] = useState(loadFromDevice);
  const [access, setAccess] = useState(loadAccess);
  const [syncs, setSyncs] = useState(loadSyncs);
  const [deviceIsDark, setDeviceIsDark] = useState(darkQuery.matches);

  // Change one or more settings: changeTheme({ glassBlur: 20 })
  const changeTheme = (changes) => setTheme((old) => ({ ...old, ...changes }));

  useEffect(() => {
    const update = (e) => setDeviceIsDark(e.matches);
    darkQuery.addEventListener("change", update);
    return () => darkQuery.removeEventListener("change", update);
  }, []);

  useAccountCopy({
    uid: currentUser?.uid,
    on: syncs.appearance,
    field: "theme",
    value: theme,
    read: (data) => data.theme,
    apply: setTheme,
  });

  useAccountCopy({
    uid: currentUser?.uid,
    on: syncs.accessibility,
    field: "accessibility",
    value: access,
    // High contrast used to be saved with the theme
    read: (data) =>
      data.accessibility ??
      (data.theme && { highContrast: data.theme.highContrastEnabled }),
    apply: setAccess,
  });

  // Keep everything on the device too
  useEffect(() => {
    for (const [name, value] of Object.entries(theme)) {
      localStorage.setItem(storageKey(name), value);
    }
  }, [theme]);

  useEffect(() => saveAccess(access), [access]);

  // Every text size is in rem, so this scales them all together
  useEffect(() => {
    document.documentElement.style.fontSize = `${textScale(access.textSize) * 100}%`;
  }, [access.textSize]);

  // Each browser makes its own choice, so this isn't saved in the HiAccount
  const setSync = (name, on) => {
    localStorage.setItem(syncKeys[name], on);
    setSyncs((old) => ({ ...old, [name]: on }));
  };

  const wallpaperOn = theme.backgroundEnabled && !access.highContrast;
  const glassOn = wallpaperOn && theme.acrylicEnabled;
  const wallpaperIsDark =
    theme.darkModePref === "auto" ? deviceIsDark : theme.darkModePref === "dark";

  // What Site.jsx needs to show the theme
  const look = {
    wallpaper: wallpaperOn && wallpaperUrl(theme.wallpaperTheme, wallpaperIsDark),
    className: [
      theme.autoColor ? theme.wallpaperTheme : theme.genericColor,
      glassOn ? "glass-on" : "glass-off",
      glassOn && theme.glassTint !== "off" && `glass-${theme.glassTint}`,
      glassOn && theme.glassGrain && "glass-grain",
      access.highContrast && "high-contrast",
      access.boldText && "bold-text",
      access.underlineLinks && "underline-links",
      access.reduceMotion && "reduce-motion",
    ]
      .filter(Boolean)
      .join(" "),
    style: {
      "--glass-alpha": `${100 - theme.glassTransparency}%`,
      "--glass-blur": `${theme.glassBlur}px`,
    },
  };

  return (
    <ThemeContext.Provider
      value={{
        ...theme,
        changeTheme,
        access,
        changeAccess: (changes) => setAccess((old) => ({ ...old, ...changes })),
        syncs,
        setSync,
        wallpaperIsDark,
        look,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
