import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('css/style.css', 'utf8');

test('main menu has a clear primary action and secondary navigation', () => {
  assert.match(html, /id="btn-singleplayer"/);
  assert.match(html, /id="btn-settings"/);
  assert.match(html, /id="btn-about"/);
  assert.match(css, /\.mc-btn-primary/);
});

test('all screens use the shared screen state contract', () => {
  for (const id of ['main-menu', 'singleplayer-screen', 'create-world-screen', 'settings-screen', 'about-screen', 'pause-screen', 'inventory-screen']) {
    assert.match(html, new RegExp(`id="${id}" class="screen`));
  }
  assert.match(css, /\.screen\.active/);
  assert.match(css, /\.screen\[hidden\]/);
});

test('game HUD exposes character status and world controls', () => {
  for (const id of ['player-panel', 'health-fill', 'food-fill', 'world-info', 'coords-hud', 'hud-pause', 'loading-progress-fill']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(css, /\.player-panel/);
  assert.match(css, /\.world-info-hud/);
  assert.match(css, /\.loading-progress/);
});

test('interface is keyboard and mobile friendly', () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media\(max-width:700px\)/);
  assert.match(html, /meta name="viewport"/);
  assert.match(html, /lang="ru"/);
});
