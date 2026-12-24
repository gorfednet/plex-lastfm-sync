import { test, after } from 'node:test';

after(() => new Promise(() => {}));
test('passes', () => {});
