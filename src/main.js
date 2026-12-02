import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import './styles/base.css';

import * as deck from './deck.js';
import * as slides from './sections/slides.js';

// Three looks of one pitch: /storm, /red, /steel (or ?v=). Same slides and content; each look brings its own CSS
// (palette, type, layout) and motion preset. T, or the look's name in the presenter bar, switches to the next one
// on the same slide.

const LOOKS = {
  storm: () => Promise.all([import('./variants/storm.css'), import('./variants/storm.js')]),
  red: () => Promise.all([import('./variants/red.css'), import('./variants/red.js')]),
  steel: () => Promise.all([import('./variants/steel.css'), import('./variants/steel.js')]),
};
const names = Object.keys(LOOKS);
const fromPath = location.pathname.split('/').filter(Boolean).pop();
const look = names.includes(fromPath) ? fromPath : names.includes(new URLSearchParams(location.search).get('v')) ? new URLSearchParams(location.search).get('v') : 'storm';
document.documentElement.dataset.variant = look;

async function start() {
  const [, { default: v }] = await LOOKS[look]();
  await document.fonts.ready;
  Object.assign(deck.config, { name: v.name, enter: v.enter, strike: v.strike, bolt: v.bolt });

  deck.config.switchVariant = () => {
    try {
      sessionStorage.setItem('resume', window.deck.state.id);
    } catch {}
    location.href = `/${names[(names.indexOf(look) + 1) % names.length]}${location.search}`;
  };

  slides.init();
  document.documentElement.classList.remove('is-loading');
  deck.start(0.2);
  document.documentElement.classList.add('is-ready');
}

start();
