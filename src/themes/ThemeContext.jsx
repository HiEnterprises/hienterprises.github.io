// The theme someone has picked, kept on their device and in their HiAccount.
// It's saved in the same place as HiOSMobile's, so the two stay in sync
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore/lite";
import { db } from "../account/firebase";
import { useAuth } from "../account/AuthContext";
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
  highContrastEnabled: false,
};

const storageKey = (name) =>
  name === "darkModePref"
    ? "hiosDarkModePreference"
    : `hios${name[0].toUpperCase()}${name.slice(1)}`;

// Only keeps settings we know about, of the right type
const clean = (saved) =>
  Object.fromEntries(
    Object.entries(saved).filter(
      ([name, value]) => name in defaults && typeof value === typeof defaults[name],
    ),
  );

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
  const [syncEnabled, setSyncEnabled] = useState(
    localStorage.getItem("hiosSyncEnabled") !== "false",
  );
  const [deviceIsDark, setDeviceIsDark] = useState(darkQuery.matches);

  // What's in the HiAccount, once it has loaded. Nothing is saved there before
  // then, so a failed load can't replace someone's theme
  const cloudTheme = useRef(null);

  // Change one or more settings: changeTheme({ glassBlur: 20 })
  const changeTheme = (changes) => setTheme((old) => ({ ...old, ...changes }));

  useEffect(() => {
    const update = (e) => setDeviceIsDark(e.matches);
    darkQuery.addEventListener("change", update);
    return () => darkQuery.removeEventListener("change", update);
  }, []);

  // Load the theme from the HiAccount after logging in
  useEffect(() => {
    if (!currentUser) return;
    let current = true;

    getDoc(doc(db, "users", currentUser.uid))
      .then((snap) => {
        if (!current) return;
        const saved = { ...loadFromDevice(), ...clean(snap.data()?.theme ?? {}) };
        cloudTheme.current = JSON.stringify(saved);
        setTheme(saved);
      })
      .catch((err) => console.error("Couldn't load the theme:", err));

    return () => {
      current = false;
      cloudTheme.current = null;
    };
  }, [currentUser]);

  // Save changes to the device, then to the HiAccount once they've settled
  useEffect(() => {
    for (const [name, value] of Object.entries(theme)) {
      localStorage.setItem(storageKey(name), value);
    }
    localStorage.setItem("hiosSyncEnabled", syncEnabled);

    const text = JSON.stringify(theme);
    if (!currentUser || !syncEnabled || !cloudTheme.current) return;
    if (text === cloudTheme.current) return;

    const timer = setTimeout(() => {
      setDoc(doc(db, "users", currentUser.uid), { theme }, { merge: true })
        .then(() => {
          if (cloudTheme.current) cloudTheme.current = text;
        })
        .catch((err) => console.error("Couldn't save the theme:", err));
    }, 500);
    return () => clearTimeout(timer);
  }, [theme, syncEnabled, currentUser]);

  const wallpaperOn = theme.backgroundEnabled && !theme.highContrastEnabled;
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
      theme.highContrastEnabled && "high-contrast",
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
        syncEnabled,
        setSyncEnabled,
        wallpaperIsDark,
        look,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
