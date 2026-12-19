import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const required = ['index.html', 'css/style.css', 'js/main.js', 'js/ui/UI.js', 'js/world/World.js'];
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) throw new Error(`Missing required file: ${file}`);
}
for (const id of ['view', 'hotbar', 'btn-singleplayer', 'btn-settings', 'settings-content', 'inv-container', 'loading']) {
  if (!html.includes(`id="${id}"`)) throw new Error(`Missing UI element: #${id}`);
}
for (const selector of ['.screen-card', '.mc-btn-primary', '@media(max-width:700px)', ':focus-visible']) {
  if (!css.includes(selector)) throw new Error(`Missing UI style contract: ${selector}`);
}
if (html.includes('fonts.googleapis.com/css2?family=Press+Start+2P') && !html.includes('family=Nunito')) {
  throw new Error('The UI must include a Cyrillic-friendly font');
}
console.log(`Static checks passed (${required.length} files, ${html.length} HTML chars, ${css.length} CSS chars)`);
