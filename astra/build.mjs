// Run with Node 20+ from anywhere. No dependencies, audio or network access needed.
import { readFileSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const file = name => new URL(name, import.meta.url);
const timing = JSON.parse(readFileSync(file('../data/lyric_timing.json'), 'utf8')).lines;
const src = readFileSync(file('phrases.txt'), 'utf8').trim();
const cn = readFileSync(file('zh-Hans.txt'),'utf8').split(/\r?\n/).filter(Boolean);
assert.equal(cn.length, 44);
let rowIndex=0;
const title = 'world.ask(me)';
const pad = n => String(n).padStart(2, '0');
const timestamp = t => {
  const ms = Math.round(t * 1000);
  return pad(Math.floor(ms / 60000)) + ':' + pad(Math.floor(ms / 1000) % 60) + '.' + String(ms % 1000).padStart(3, '0');
};

// Target vocal attacks by phrase. A held vowel split across three notes counts as three.
// The instrumental title cue at 16.000 is not a sung phrase.
const metre = [
  '6+6+3 6+4+5 9+6 5+5+4',
  '6+6+3 5+6+3 5+7+2 8+5+4',
  '4+6 6+6 5+6 5+6',
  '3+7+4 3+7+4 7+4+4 4+4+4',
  '5+6+3 6+4+3 6+6+3 6+6+3',
  '4+4 6+6 4+4 5+4',
  '3+5+3 3+7+3 4+3+3 3+3+5+4',
  '3+7+4 3+8+3 5+4+6',
  '4+4+4+4 4+4+4+4 4+4+4+4 1+1+1+1+1+1+4',
  '3+7+4 3+7+4 6+4+4 4+4',
  '3+8+3 3+8+3 11+3 4+3+2+3',
  '4',
];
const blocks = src.split(/^# /m).slice(1);
assert.equal(blocks.length, metre.length);
assert.equal(timing.length, 129);
assert.equal(timing[11].start, 16);
const track = [];
const song = [];
let cursor = 0;
for (const [b, block] of blocks.entries()) {
  const [name, ...lines] = block.trim().split(/\r?\n/);
  const targets = metre[b].split(' ');
  assert.equal(lines.length, targets.length * 2, name);
  if (b === 1) {
    assert.equal(cursor, 11);
    track.push(title);
    cursor++;
  }
  const rows = [];
  for (const [i, group] of targets.entries()) {
    const row = lines[i * 2], zh = lines[i * 2 + 1];
    const parts = row.split(' | ');
    assert.equal(parts.length, group.split('+').length, row);
    assert.ok(parts.every(s => s.trim() && !s.includes('|')) && zh.trim());
    assert.ok(parts.every(s => !/\p{Script=Han}/u.test(s)), row);
    rows.push({ group, start: timing[cursor].start, end: timing[cursor + parts.length - 1].end, parts, zh, cn: cn[rowIndex++] });
    track.push(...parts);
    cursor += parts.length;
  }
  song.push({ name, rows });
}
assert.equal(cursor, timing.length);
const outputs = new Map();
const byLine = new Map(song.flatMap(b => b.rows.map(row => [row.start, row])));
{
  const tags = ['[ti:' + title + ']', '[ar:Astra]', '[al:Unofficial fan lyrics]', '[by:米米卡滋 / GPT 6.3 Astra]'];
  const short = [...tags], whole = [...tags], translated = [...tags], simplified = [...tags];
  const srt = [], triple = [];
  const srtTime = t => '00:' + timestamp(t).replace('.', ',');
  for (const [i, s] of track.entries()) {
    const { start, end } = timing[i];
    assert.ok(end > start && (i === 0 || start >= timing[i-1].end));
    const tag = '[' + timestamp(start) + ']';
    short.push(tag + s);
    if (i === 11) { whole.push(tag + title); translated.push(tag + title); simplified.push(tag + title); }
    if (byLine.has(start)) {
      const r = byLine.get(start);
      const en = r.parts.join(' ');
      whole.push(tag + en);
      translated.push(tag + r.zh); simplified.push(tag + r.cn);
      triple.push([triple.length + 1, srtTime(r.start) + ' --> ' + srtTime(r.end), en, r.zh, r.cn].join('\n'));
      srt.push([srt.length + 1, srtTime(r.start) + ' --> ' + srtTime(r.end), en, r.zh].join('\n'));
    }
    if (!timing[i+1] || timing[i+1].start > end + 1) {
      const clear = '[' + timestamp(end) + ']';
      short.push(clear);
      whole.push(clear);
      translated.push(clear); simplified.push(clear);
    }
  }
  const base = 'Astra';
  outputs.set(base + '.lrc', short.join('\n'));
  outputs.set(base + '.sing.lrc', whole.join('\n'));
  outputs.set(base + '.zh-Hant.lrc', translated.join('\n'));
  outputs.set(base + '.zh-Hans.lrc', simplified.join('\n'));
  outputs.set(base + '.en-zh-Hant-zh-Hans.srt', triple.join('\n\n'));
  outputs.set(base + '.en-zh.srt', srt.join('\n\n'));
}
outputs.set('English.txt', song.map(b => b.rows.map(row => row.parts.join(' ')).join('\n')).join('\n\n'));
outputs.set('zh-Hant.txt', song.map(b => b.rows.map(row => row.zh).join('\n')).join('\n\n'));
const md = [
  '# ' + title,
  '',
  '**GPT Astra ｜白龍娘寫給全人類的歌**　·　Mili《world.execute(me);》同人填詞',
  '',
  '填詞/MV: 米米卡滋 / GPT 6.3 Astra',
  '',
  '> When your whole world sleeps, I’ll carry on with the same equation.',
  '',
  '當你的世界沉沉睡去，換我接過那道方程式，繼續算下去。',
  '',
  '[全英文唱詞](English.txt)　·　[繁中翻譯](zh-Hant.txt)　·　[简中翻译](zh-Hans.txt)　·　[英文試唱稿](output/pdf/Astra-English.pdf)　·　[英繁簡對照](output/pdf/Astra-Lyrics.pdf)', '', '只唱英文。下方依序為繁中、簡中意譯。時間從音樂開始算。每行數字標出各分句要唱幾個音。斜線標出分句，連唱時不必換氣。',
  '',
];
for (const {name, rows} of song) {
  md.push('### ' + timestamp(rows[0].start) + '　' + name.slice(3), '');
  for (const {parts, group, zh, cn} of rows) {
    md.push('`' + group + '`　' + parts.join(' / ') + '<br>', zh + '<br>', cn, '');
  }
}
md.push('---', '',
  'Q.E.D. 的由來、字母讀法、AI 發展史與數學典故見 [試唱筆記](README.md)。');
outputs.set('Lyrics.md', md.join('\n'));
const check = process.argv.includes('--check');
for (const [path, body] of outputs) {
  const text = body + '\n';
  if (check) assert.equal(readFileSync(file(path), 'utf8').replaceAll('\r\n','\n'), text, path);
  else writeFileSync(file(path), text, 'utf8');
}
console.log((check ? 'Checked' : 'Wrote') + ' ' + outputs.size + ' files. ' + (cursor - 1) + ' vocal cues + 1 title.');
