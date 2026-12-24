// Run with: node --test
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { SHEET, build } from '../tools/build.mjs';
import { doors, drawLevel, isIndoor, overlaps, shared, size, totals } from '../tools/plan.mjs';

const file = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const json = (name) => JSON.parse(file(`content/${name}.json`));
const homes = json('homes');
const languages = ['en', 'fr', 'ar'];

function leaves(value, path = '') {
  if (typeof value !== 'object' || value === null) return { [path]: value };
  return Object.assign({}, ...Object.entries(value).map(([k, v]) => leaves(v, `${path}.${k}`)));
}

test('the published pages match the content files', () => {
  for (const [name, text] of Object.entries(build())) assert.equal(file(name), text, `${name} is out of date: run node tools/build.mjs`);
});

test('every language has the same texts and placeholders', () => {
  // Arabic has more plural forms, and "one" and "two" are words there.
  const plain = (code) => { const { count, ...rest } = json(code); return leaves(rest); };
  const english = plain('en');
  const places = (text) => (String(text).match(/\{\w+\}/g) ?? []).sort();
  for (const code of languages) {
    const other = plain(code);
    assert.deepEqual(Object.keys(other).sort(), Object.keys(english).sort());
    for (const key of Object.keys(english)) {
      assert.ok(String(other[key]).trim(), `${code}${key} is empty`);
      assert.deepEqual(places(other[key]), places(english[key]), `${code}${key}`);
    }
    for (const forms of Object.values(json(code).count)) assert.ok(forms.one && forms.other);
  }
});

test('every plan can be lived in', () => {
  for (const home of homes) for (const { rooms } of home.levels) {
    assert.deepEqual(overlaps(rooms), [], `${home.id}: rooms overlap`);
    assert.deepEqual(doors(rooms).unreached.map((r) => r.type), [], `${home.id}: rooms without a door`);
    for (const { stairs, ...room } of rooms) if (stairs) {
      assert.ok(stairs.x >= room.x && stairs.y >= room.y && stairs.x + stairs.w <= room.x + room.w && stairs.y + stairs.h <= room.y + room.h, `${home.id}: stairs outside their room`);
    }
    assert.doesNotMatch(drawLevel({ rooms }, { first: 1, entry: true }), /NaN|undefined/);
  }
});

test('stairs meet from one level to the next', () => {
  for (const home of homes) if (home.levels.length > 1) {
    const flights = home.levels.map(({ rooms }) => rooms.find((room) => room.stairs)?.stairs);
    for (const flight of flights) assert.deepEqual(flight, flights[0], home.id);
  }
});

test('every home fits the common sheet, so all plans keep one scale', () => {
  for (const home of homes) {
    const sizes = home.levels.map((level) => size(level.rooms));
    const width = sizes.reduce((sum, s) => sum + s.w, (sizes.length - 1) * SHEET.between);
    assert.ok(width + SHEET.left * 2 <= SHEET.w, `${home.id} is ${width} m wide: make SHEET.w larger`);
    assert.ok(Math.max(...sizes.map((s) => s.h)) + SHEET.top <= SHEET.h, `${home.id} is too deep: make SHEET.h larger`);
  }
});

test('homes have a text and pictures in every language', () => {
  for (const home of homes) {
    assert.ok(['sale', 'rent'].includes(home.kind) && home.price > 0);
    for (const code of languages) assert.equal(json(code).list[home.id].photos.length, home.photos.length, `${code} ${home.id}`);
    for (const room of home.levels.flatMap((level) => level.rooms)) assert.ok(json('en').rooms[room.type], room.type);
  }
});

test('sizes and rooms are counted from the plan', () => {
  const home = { levels: [{ rooms: [{ type: 'hall', x: 0, y: 0, w: 2, h: 5 }, { type: 'bedroom', x: 2, y: 0, w: 4, h: 5 }, { type: 'terrace', x: 0, y: 5, w: 6, h: 2 }] }] };
  assert.deepEqual(totals(home), { area: 30, terrace: 12, levels: 1, bedrooms: 1, bathrooms: 0 });
  assert.equal(isIndoor({ type: 'terrace' }), false);
  assert.deepEqual(shared(...home.levels[0].rooms), { side: 'right', from: 0, to: 5 });
  assert.equal(shared({ x: 0, y: 0, w: 1, h: 1 }, { x: 1, y: 1, w: 1, h: 1 }), null, 'corners are not walls');
});

test('every local file used by the pages exists', () => {
  for (const [page, text] of Object.entries(build())) if (page.endsWith('.html')) {
    const here = new URL(`../${page}`, import.meta.url);
    const links = [...text.matchAll(/(?:src|href|data-photo)="([^":]+)"/g)].map((m) => m[1].split('#')[0]).filter(Boolean);
    const sets = [...text.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
    for (const link of new Set([...links, ...sets])) assert.ok(existsSync(new URL(link.endsWith('/') ? `${link}index.html` : link, here)), `${page}: ${link}`);
  }
});
