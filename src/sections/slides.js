import { slide, scrollMode } from '../deck.js';
import { hoverZoom } from '../zoom.js';
import * as open from './open.js';

// Every slide's build: its videos play while it's on, its creatives enlarge on hover.

/** Videos run only while their slide is on; a long reel loads only when its slide is near. */
function videos(tl, el) {
  const vids = [...el.querySelectorAll('video')];
  if (!vids.length) return;
  tl.call(() => vids.forEach((v) => {
    v.preload = 'auto';
    v.play().catch(() => {});
  }), null, 0.3);
  return () => vids.forEach((v) => v.pause());
}

function zoom(el) {
  const items = [...el.querySelectorAll('.zoomable')];
  return items.length ? hoverZoom(el, items, (it) => it.querySelector('.frame') ?? it) : null;
}

export function init() {
  open.init();
  for (const el of document.querySelectorAll('main > .slide')) {
    slide(el.id, (tl, el) => {
      const leaves = [videos(tl, el), scrollMode ? null : zoom(el), el.id === 'open' ? open.build(tl, el) : null];
      return () => leaves.forEach((f) => f?.());
    });
  }
}
