import fs from 'node:fs';

// Fastest top-10 word frequency in Node.
// One pass over the raw bytes: each word of <=10 letters is packed
// into a base-27 number (leading 1 keeps lengths apart) and counted
// in a Map keyed by that number, so no string is allocated per word.
// Longer words fall back to a string-keyed Map. Only the distinct
// words are decoded and sorted (count desc, word asc) at the end.

const name = fs.readdirSync('/input')[0];
const buf = fs.readFileSync('/input/' + name);
const counts = new Map();
const longCounts = new Map();
let code = 1;
let len = 0;
let start = 0;
for (let i = 0; i <= buf.length; i++) {
  const c = i < buf.length ? buf[i] : 32;
  if (c >= 97 && c <= 122) {
    if (len === 0) start = i;
    len++;
    if (len <= 10) code = code * 27 + (c - 96);
  } else if (len > 0) {
    if (len <= 10) {
      counts.set(code, (counts.get(code) || 0) + 1);
    } else {
      const w = buf.toString('latin1', start, i);
      longCounts.set(w, (longCounts.get(w) || 0) + 1);
    }
    code = 1;
    len = 0;
  }
}

const rows = [];
for (const [codeKey, count] of counts) {
  let x = codeKey;
  let w = '';
  while (x > 1) {
    w = String.fromCharCode(96 + (x % 27)) + w;
    x = Math.floor(x / 27);
  }
  rows.push([count, w]);
}
for (const [w, count] of longCounts) rows.push([count, w]);
rows.sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1));
const out = rows.slice(0, 10).map((r) => r[1] + ' ' + r[0]).join('\n');
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', out ? out + '\n' : '');
