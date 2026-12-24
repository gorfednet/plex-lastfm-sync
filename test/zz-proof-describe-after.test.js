import { describe, test, after } from 'node:test';

describe('proof: a describe whose after hook throws', () => {
  after(() => { throw new Error('proof: after hook throws'); });
  test('passes', () => {});
});
