// Cross-check the authored captions, performance data, plate list and links.
import { strict as assert } from 'node:assert';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const file = path => join(root, path);
const text = path => readFileSync(file(path), 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
const {lines} = JSON.parse(text('astra/mv/words.json'));
const seconds = s => {
  const [h,m,ms] = s.split(':');
  return Number(h)*3600 + Number(m)*60 + Number(ms.replace(',', '.'));
};
const codes = { '': ['text','zh','cn'], '.en':['text'], '.zh-Hant':['zh'], '.zh-Hans':['cn'] };
for (const [suffix,keys] of Object.entries(codes)) {
  const captions = text('timing/world.ask(me)' + suffix + '.srt').trim().split(/\n\n+/);
  assert.equal(captions.length, lines.length);
  for (const [i,record] of captions.entries()) {
    const [n,stamp,...words] = record.split('\n');
    const [start,end] = stamp.split(' --> ').map(seconds);
    assert.equal(Number(n), i + 1);
    assert.deepEqual(words, keys.map(k => lines[i][k]), 'Subtitle ' + n + suffix);
    assert(Math.abs(start-lines[i].start)<.00001 && Math.abs(end-lines[i].end)<.00001);
    assert(end>start && (!i || start>=lines[i-1].end));
  }
}
const markers = text('timing/chapters.zh-Hans.txt').trim().split('\n').map(line => {
  const match = /^(\d{2}):([0-5]\d) (.+)$/.exec(line);
  assert(match, 'Invalid chapter: ' + line);
  return 60*Number(match[1]) + Number(match[2]);
});
assert(markers.length>=2 && markers.length<=10 && markers[0]===0);
const duration = JSON.parse(text('astra/mv/bands.json')).meta.duration;
for (const [i,t] of markers.entries()) assert((markers[i+1] ?? duration)-t>=5, 'Short chapter at ' + t);
const notes = lines.flatMap(l => l.words.flatMap(w => w.notes));
const rows = text('timing/Vocal timing.csv').trim().split('\n').slice(1);
assert.equal(notes.length, rows.length);
for (let i = 0; i < rows.length; i++) {
  const [event,line,cue,position,onset,vowel,release] = rows[i].split(',').slice(0,7).map(Number);
  assert.equal(event, i + 1);
  assert(line>=1 && line<=lines.length && cue>=1 && cue<=128 && position>=1);
  assert(onset<=vowel && vowel<release);
  assert.equal(vowel, notes[i]);
}
assert.equal(text('timing/Vocal cues.csv').trim().split('\n').length,129);
const plates = readdirSync(file('astra/mv/ink')).filter(x=>x.endsWith('.png'));
const kit = text('astra/mv/kit.mjs');
assert.equal(plates.length,14);
for (const plate of plates) assert(kit.includes("'" + plate.slice(0,-4) + "'"), plate);
assert(existsSync(file('assets/character/f_reach.png')));
let links=0;
function checkDocs(folder) {
  for (const entry of readdirSync(folder, { withFileTypes:true })) {
    if (entry.name.startsWith('.') || entry.isSymbolicLink() || ['node_modules','out','dist'].includes(entry.name)) continue;
    const path = join(folder,entry.name);
    if (entry.isDirectory()) { checkDocs(path); continue; }
    if (!entry.name.endsWith('.md')) continue;
    for (const match of readFileSync(path,'utf8').matchAll(/\]\(([^)\s]+)\)/g)) {
      const href=match[1].split('#')[0];
      if (!href || /^https?:\/\//i.test(href)) continue;
      const target=resolve(dirname(path), decodeURIComponent(href));
      assert(target.startsWith(root) && existsSync(target), path + ' links to ' + href);
      links++;
    }
  }
}
checkDocs(root);
console.log('PASS | ' + markers.length + ' Bilibili chapters / 4 subtitle sets / ' + rows.length + ' vocal events / 15 plates / ' + links + ' relative links');
