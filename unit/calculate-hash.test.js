import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { test } from 'node:test';
import { calculateHash } from '../src/commands/calculate-hash.js';
import { createTestPaths, SHA256_ABC } from './helpers.js';

test('calculateHash prints the known SHA-256 hash of abc', (t) => {
    const { file } = createTestPaths(t);
    writeFileSync(file, 'abc');
    const log = t.mock.method(console, 'log', () => {});

    calculateHash(file);

    assert.deepEqual(log.mock.calls.map((call) => call.arguments), [[SHA256_ABC]]);
});

test('calculateHash throws when the file does not exist', (t) => {
    const { file } = createTestPaths(t);

    assert.throws(() => calculateHash(file), { code: 'ENOENT' });
});
