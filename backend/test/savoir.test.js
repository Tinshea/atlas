import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_BYTES, noteId, noteItem, noteRow, savoirData, savoirKey,
} from '../src/services/savoir.js';

const ID = '3f0c1f5e-8a55-4c1b-9d3e-0a1b2c3d4e5f';

test('les clés de livre, de parcours, de planète et de note passent', () => {
  for (const k of ['an-deriv', 'parcours', 'pl-1a2b3c4d', `n-${ID}`]) assert.equal(savoirKey(k), k);
});

test('une clé vide, trop longue ou exotique est refusée', () => {
  for (const k of [undefined, '', 'AN', '-x', '../x', 'a'.repeat(41), "a';--"]) {
    assert.throws(() => savoirKey(k), { status: 400 });
  }
});

test('seule une clé « n- » désigne une note, et son identifiant est vérifié', () => {
  assert.equal(noteId('nu-newton'), null);
  assert.equal(noteId(`n-${ID}`), ID);
  assert.throws(() => noteId('n-12'), { status: 400 });
});

test('le contenu est un objet, borné en OCTETS', () => {
  assert.equal(savoirData({ t: 'an-lim' }), '{"t":"an-lim"}');
  for (const d of [undefined, null, 'x', 3, [1]]) assert.throws(() => savoirData(d), { status: 400 });
  assert.throws(() => savoirData({ x: 'é'.repeat(MAX_BYTES / 2) }), { status: 400 });
});

test('une note survit à l’aller-retour entre le monde et la table', () => {
  const data = { t: 'note', b: 'Une idée', p: 'pl1', o: 'an-lim', e: 1, at: 1700000000000, d: [0, 1, 0] };
  const r = noteRow(data);
  const back = noteItem({
    id: ID, body: r.body, pinned: r.pinned, planet: r.planet, book: r.book,
    place: JSON.parse(r.place), created_at: r.createdAt,
  });
  assert.deepEqual(back, { key: `n-${ID}`, data });
});

test('une note du Carnet, d’avant l’univers, arrive sans planète', () => {
  const { data } = noteItem({ id: ID, body: 'x', pinned: false, created_at: new Date(5) });
  assert.deepEqual(data, { t: 'note', b: 'x', p: '', o: null, e: 0, at: 5, d: null });
});

test('vide, trop longue, ou mal placée', () => {
  assert.throws(() => noteRow({ b: '   ' }), { status: 400 });
  assert.throws(() => noteRow({ b: 'a'.repeat(2001) }), { status: 400 });
  assert.equal(noteRow({ b: 'x', d: [9, 0, 0] }).place, null);
  assert.equal(noteRow({ b: 'x', p: '../..' }).planet, null);
  assert.ok(noteRow({ b: 'x', at: 9e14 }).createdAt <= new Date());
});
