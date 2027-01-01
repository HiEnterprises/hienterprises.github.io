// Grows a tile until it fills the screen, then shows its page behind it. Going
// back shrinks the page into the tile. The same as openTile.js in HiOSMobile
import { reducedMotion } from "./reducedMotion";

const GROW = 250;
const SHRINK = 280;
const FADE = 200;
const SETTLE = 60; // time for the next page to draw and go to its top

let busy = false;
let last = null; // the tile someone left by

const findTile = (name) => document.querySelector(`[data-tile="${CSS.escape(name)}"]`);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// The time limit is for hidden tabs, where animations can stall
const finished = (animation, duration) =>
  Promise.race([animation.finished.catch(() => {}), wait(duration + 700)]);

const pageDrawn = () =>
  Promise.race([
    new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    wait(1000),
  ]);

const full = {
  cover: { clipPath: "inset(0px 0px 0px 0px)" },
  picture: { translate: "0px 0px", scale: "1" },
};

// How the cover looks when it's the same size as the tile
function sameAs(tile) {
  const box = tile.getBoundingClientRect();
  const { innerWidth: width, innerHeight: height } = window;
  const inset = [box.top, width - box.right, height - box.bottom, box.left]
    .map((side) => `${Math.max(0, side)}px`)
    .join(" ");
  return {
    cover: { clipPath: `inset(${inset})` },
    picture: {
      translate: `${box.left + (box.width - width) / 2}px ${box.top + (box.height - height) / 2}px`,
      scale: "0.6",
    },
  };
}

// Goes outside the page, because the page is about to change
function addCover(image) {
  const page = document.querySelector(".hm");
  const colours = getComputedStyle(page);
  const cover = document.createElement("div");
  cover.className = "hm-cover";
  cover.setAttribute("aria-hidden", "true");
  cover.style.background = page.classList.contains("high-contrast")
    ? colours.getPropertyValue("--background")
    : `color-mix(in srgb, ${colours.getPropertyValue("--primary")} 55%, #000000)`;
  const picture = document.createElement("img");
  picture.src = image;
  picture.alt = "";
  cover.append(picture);
  document.body.append(cover);
  return { cover, picture };
}

function play({ cover, picture }, from, to, duration) {
  const timing = { duration, easing: "cubic-bezier(0.1, 0.9, 0.2, 1)", fill: "both" };
  picture.animate([from.picture, to.picture], timing);
  return finished(cover.animate([from.cover, to.cover], timing), duration);
}

async function fadeOut({ cover }) {
  const timing = { duration: FADE, fill: "both" };
  await finished(cover.animate([{ opacity: 1 }, { opacity: 0 }], timing), FADE);
  cover.remove();
  busy = false;
}

// Call `go` to change page once the tile fills the screen
export async function openTile({ name, image }, go) {
  if (busy) return;
  last = { name, image, scroll: window.scrollY };
  if (reducedMotion()) return go();

  busy = true;
  const parts = addCover(image);
  await play(parts, sameAs(findTile(name)), full, GROW);
  go();
  await wait(SETTLE);
  await pageDrawn();
  fadeOut(parts);
}

// Call when the tiles appear again
export async function closeTile() {
  if (!last) return;
  const { name, image, scroll } = last;
  last = null;

  const parts = busy || reducedMotion() ? null : addCover(image);
  if (parts) busy = true;
  await wait(SETTLE);
  window.scrollTo(0, scroll);
  if (!parts) return;

  // Everything is already in place behind the cover
  document
    .querySelector(".hm-page")
    ?.getAnimations({ subtree: true })
    .forEach((animation) => animation.finish());
  await pageDrawn();
  const tile = findTile(name);
  const box = tile?.getBoundingClientRect();
  if (box && box.bottom > 0 && box.top < window.innerHeight) {
    await play(parts, full, sameAs(tile), SHRINK);
  }
  fadeOut(parts);
}
