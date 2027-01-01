// Square picture tiles. Each item needs a name, image and link.
// Tiles with a text turn over to show it now and then, like HiOSMobile's
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SmartLink, isOtherSite } from "../shared/parts";
import { closeTile, openTile } from "./openTile";
import { reducedMotion } from "./reducedMotion";

const between = (min, max) => (min + Math.random() * (max - min)) * 1000;

// Each tile turns in its own time. There are more here than in the app, so
// they wait longer and only one or two show their text at once
function useTurning() {
  const text = useRef(null);
  const [turned, setTurned] = useState(false);

  useEffect(() => {
    if (!text.current) return;
    // Small tiles with large text stay as they are
    const fits = () => text.current.scrollHeight <= text.current.clientHeight + 1;
    let timer;
    const next = (showingText, seconds) => {
      timer = setTimeout(() => {
        const turn = !document.hidden && (showingText || (fits() && !reducedMotion()));
        const nowText = turn ? !showingText : showingText;
        setTurned(nowText);
        next(nowText, nowText ? between(8, 12) : between(50, 110));
      }, seconds);
    };
    next(false, between(10, 80));
    return () => clearTimeout(timer);
  }, []);

  return [turned, text];
}

function Tile({ item }) {
  const navigate = useNavigate();
  const [turned, text] = useTurning();

  const open = (e) => {
    // Leave other websites and new tabs to the browser
    if (isOtherSite(item.link) || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openTile(item, () => navigate(item.link));
  };

  return (
    <SmartLink
      to={item.link}
      className={`hm-tile ${turned ? "is-turned" : ""}`}
      data-tile={item.name}
      onClick={open}
    >
      <div className="hm-face">
        <img src={item.image} alt="" loading="lazy" />
        <span>{item.name}</span>
      </div>
      {item.text && (
        <div className="hm-face is-back" aria-hidden="true">
          <p ref={text}>{item.text}</p>
          <span>{item.name}</span>
        </div>
      )}
    </SmartLink>
  );
}

export default function Tiles({ items }) {
  useEffect(() => {
    closeTile();
  }, []);

  return (
    <div className="hm-tiles">
      {items.map((item) => (
        <Tile key={item.name} item={item} />
      ))}
    </div>
  );
}
