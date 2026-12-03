import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import './styles/base.css';

import * as deck from './deck.js';
import * as slides from './sections/slides.js';
import './variants/storm.css';
import storm from './variants/storm.js';
import * as track from './track.js';

// One look: Storm Night, the client's pick (Red Thunder and Steel Warehouse are retired). /storm, /red and /steel
// still serve this page (vercel.json), so links already sent keep working; <html data-variant="storm"> scopes its CSS.

async function start() {
  await document.fonts.ready;
  Object.assign(deck.config, { enter: storm.enter, strike: storm.strike, bolt: storm.bolt });

  slides.init();
  document.documentElement.classList.remove('is-loading');
  deck.start(0.2);
  document.documentElement.classList.add('is-ready');
  track.start(); // who watched which slide, for how long (api/track.js)
}

start();
