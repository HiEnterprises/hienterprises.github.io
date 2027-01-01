// A row of wallpapers to scroll through and pick from
import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "../motion/reducedMotion";
import { Panel } from "../shared/parts";
import Icon from "../shared/Icon";
import { useTheme } from "./ThemeContext";
import { wallpaperUrl } from "./themeList";
import "./wallpaperStrip.css";

export default function WallpaperStrip({ title, wallpapers }) {
  const theme = useTheme();
  const strip = useRef(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  const wallpapersOn = theme.backgroundEnabled && !theme.access.highContrast;

  const updateArrows = () => {
    if (!strip.current) return; // the page has just been left
    const { scrollLeft, scrollWidth, clientWidth } = strip.current;
    setCanScroll({
      left: scrollLeft > 4,
      right: scrollLeft < scrollWidth - clientWidth - 4,
    });
  };

  // Also runs when the strip first appears, and when the window changes size
  useEffect(() => {
    const watcher = new ResizeObserver(updateArrows);
    watcher.observe(strip.current);
    return () => watcher.disconnect();
  }, []);

  const scroll = (direction) =>
    strip.current.scrollBy({
      left: direction * Math.max(220, strip.current.clientWidth * 0.75),
      behavior: reducedMotion() ? "auto" : "smooth",
    });

  const pick = (value) =>
    theme.changeTheme({
      backgroundEnabled: true,
      acrylicEnabled: true,
      autoColor: true,
      wallpaperTheme: value,
    });

  return (
    <Panel>
      <div className="hm-strip-top">
        <h2>{title}</h2>
        {(canScroll.left || canScroll.right) && (
          <div>
            <button
              type="button"
              aria-label={`Scroll ${title} left`}
              disabled={!canScroll.left}
              onClick={() => scroll(-1)}
            >
              <Icon name="chevron_left" />
            </button>
            <button
              type="button"
              aria-label={`Scroll ${title} right`}
              disabled={!canScroll.right}
              onClick={() => scroll(1)}
            >
              <Icon name="chevron_right" />
            </button>
          </div>
        )}
      </div>

      <div className="hm-strip" ref={strip} onScroll={updateArrows}>
        {wallpapers.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={wallpapersOn && theme.wallpaperTheme === value}
            onClick={() => pick(value)}
          >
            <img src={wallpaperUrl(value, theme.wallpaperIsDark, true)} alt="" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </Panel>
  );
}
