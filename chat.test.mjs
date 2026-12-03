import test from 'node:test';
import assert from 'node:assert/strict';
import { localAnswer } from './chat.mjs';
test('Carom App answer stays grounded', () => {
  const x = localAnswer('What is Carom App?');
  assert.equal(x.topic, 'projects');
  assert.match(x.answer, /in development/);
});
test('Turkish question about chess', () => {
  const x = localAnswer('Satranç seviyen nedir?');
  assert.equal(x.topic, 'chess');
  assert.match(x.answer, /2300/);
});
test('Unknown question gets a helpful fallback', () => {
  assert.equal(localAnswer('How many dogs does Egemen have?').topic, 'help');
});
test('BUEPT matched as education', () => {
  assert.equal(localAnswer('Did he pass BUEPT?').topic, 'education');
});
