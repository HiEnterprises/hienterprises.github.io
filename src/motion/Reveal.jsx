// The highlight: a light that follows the pointer, or shows where you tap, and
// picks out the edges of anything close to it. The same as HiOSMobile's.
//
// It draws on its own layer above the page, so the buttons are never changed.
import { useEffect, useRef } from "react";

// Add a selector here to give something else the highlight
const targets = [
  ".hm-tile",
  ".hm-row",
  ".hm-button",
  ".hm-action:not(:disabled)",
  ".hm-switch",
  ".hm-dropdown",
  ".hm-jumps button",
  ".hm-strip button",
  ".hm-strip-top button:not(:disabled)",
  ".hm-bar-links a",
  ".hm-bar-button",
].join(",");

// How close the pointer must be before an edge starts to light up, in pixels
const REACH = 90;

export default function Reveal() {
  const ref = useRef(null);

  useEffect(() => {
    const layer = ref.current;
    let frame = 0;
    let point = null;
    let stopAt = 0; // when a tap's fade out has finished

    const hide = () => {
      point = null;
      cancelAnimationFrame(frame);
      frame = 0;
      layer.classList.remove("is-on");
      layer.replaceChildren();
    };

    // Runs every frame while the light shows, so it stays on its buttons when
    // the page scrolls
    const draw = (now) => {
      frame = 0;
      if (!point || (stopAt && now > stopAt)) return;
      const { x, y } = point;
      let used = 0;

      document.querySelectorAll(targets).forEach((el) => {
        const box = el.getBoundingClientRect();
        if (!box.width || !box.height) return;

        // The nearest part of the button to the pointer
        const nearX = Math.min(Math.max(x, box.left + 2), box.right - 2);
        const nearY = Math.min(Math.max(y, box.top + 2), box.bottom - 2);
        const distance = Math.hypot(x - nearX, y - nearY);
        if (distance > REACH) return;

        // Skip anything hidden behind the top bar
        const hit = document.elementFromPoint(nearX, nearY);
        if (!hit || !el.contains(hit)) return;

        const light = layer.children[used] ?? layer.appendChild(document.createElement("div"));
        used += 1;
        light.className = `hm-reveal ${distance <= 2 ? "is-over" : ""}`;
        light.style.cssText = `left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px;--x:${x - box.left}px;--y:${y - box.top}px`;
      });

      while (layer.children.length > used) layer.lastChild.remove();
      frame = requestAnimationFrame(draw);
    };

    const show = (e) => {
      point = { x: e.clientX, y: e.clientY };
      stopAt = 0;
      layer.classList.add("is-on");
      if (!frame) frame = requestAnimationFrame(draw);
    };

    // Fingers can't hover, so the light fades when they let go
    const release = (e) => {
      if (e.pointerType === "mouse") return;
      stopAt = performance.now() + 350;
      layer.classList.remove("is-on");
    };

    const stop = new AbortController();
    const options = { passive: true, signal: stop.signal };
    document.addEventListener("pointermove", show, options);
    document.addEventListener("pointerdown", show, options);
    document.addEventListener("pointerup", release, options);
    document.addEventListener("pointercancel", hide, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    window.addEventListener("hashchange", hide, options);

    return () => {
      stop.abort();
      hide();
    };
  }, []);

  return <div ref={ref} className="hm-reveal-layer" aria-hidden="true" />;
}
