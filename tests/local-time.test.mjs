import assert from 'node:assert/strict';
import test from 'node:test';
import { describeLocalTime } from '../src/scripts/local-time.ts';

/** Intl separa «p. m.» con espacios duros. */
const say = (iso, zone) => describeLocalTime(new Date(iso), zone).replace(/\s/g, ' ');

test('en la misma hora no menciona diferencia', () => {
  assert.equal(say('2026-12-25T22:52:30Z', 'America/Mazatlan'), 'En Mazatlán son las 3:52 p. m.');
});

test('indica cuánto cambia para quien visita desde otra zona', () => {
  const at = '2026-12-25T22:52:30Z';
  assert.match(say(at, 'America/Mexico_City'), /3:52 p\. m\., 1 hora menos que donde estás\.$/);
  assert.match(say(at, 'America/Los_Angeles'), /, 1 hora más que donde estás\.$/);
  assert.match(say(at, 'Europe/Madrid'), /, 8 horas menos que donde estás\.$/);
  assert.match(say(at, 'Asia/Kolkata'), /, 12 horas y 30 minutos menos que donde estás\.$/);
});

test('considera el horario de verano ajeno, el singular y la medianoche', () => {
  assert.match(say('2026-07-01T20:05:00Z', 'Europe/Madrid'), /^En Mazatlán es la 1:05 p\. m\., 9 horas menos/);
  assert.match(say('2026-12-25T07:00:00Z', 'America/Mazatlan'), /son las 12:00 a\. m\.$/);
});
