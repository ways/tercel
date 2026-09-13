const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..', '..');
const assets = __dirname;

const SIZE = 1024;
const S = 8;

const sideSvg = fs.readFileSync(path.join(root, 'side.svg'), 'utf8');
const idAt = sideSvg.indexOf('id="layer1"');
if (idAt < 0) throw new Error('layer1 group not found in side.svg');
const gStart = sideSvg.lastIndexOf('<g', idAt);
const contentStart = sideSvg.indexOf('>', idAt) + 1;
const contentEnd = sideSvg.indexOf('</g>', contentStart);
const car = sideSvg.slice(contentStart, contentEnd).trim();

const carCx = 43.1, carCy = 52.3;
const tx = SIZE / 2 - carCx * S;
const ty = SIZE / 2 - carCy * S;

const svg = (body, bg) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">${bg ? `<rect width="${SIZE}" height="${SIZE}" fill="${bg}"/>` : ''}<g transform="translate(${tx},${ty}) scale(${S})">${car}</g></svg>`;

const files = {
  'icon.svg': svg('', '#000000'),
  'icon-foreground.svg': svg('', null),
  'icon-background.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}"><rect width="${SIZE}" height="${SIZE}" fill="#000000"/></svg>`
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(assets, name), content);
}

const png = (svgName, pngName, keepAlpha) => {
  const bg = keepAlpha ? '--background-color=transparent' : '';
  execSync(`rsvg-convert ${bg} -w ${SIZE} -h ${SIZE} -o ${pngName} ${svgName}`, { cwd: assets });
};

png('icon.svg', 'icon.png', false);
png('icon-foreground.svg', 'icon-foreground.png', true);
png('icon-background.svg', 'icon-background.png', false);
fs.copyFileSync(path.join(assets, 'icon.png'), path.join(assets, 'icon-only.png'));

for (const name of ['icon.png', 'icon-only.png', 'icon-foreground.png', 'icon-background.png']) {
  console.log('wrote assets/' + name);
}