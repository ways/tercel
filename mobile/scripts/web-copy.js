const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');
const www = path.resolve(__dirname, '..', 'www');

const files = ['index.html', 'SuiGenerisRg-Regular.ttf.woff'];

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });

for (const f of files) {
  const src = path.join(root, f);
  if (!fs.existsSync(src)) {
    console.error('missing ' + src);
    process.exit(1);
  }
  fs.copyFileSync(src, path.join(www, f));
  console.log('copied ' + f);
}
console.log('www ready at ' + www);