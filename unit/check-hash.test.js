import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { test } from 'node:test';
import { checkHash } from '../src/commands/check-hash.js';
import { createTestPaths, mockProcessExit, SHA256_ABC } from './helpers.js';

test('checkHash accepts a matching hash', (t) => {
    const { file } = createTestPaths(t);
    writeFileSync(file, 'abc');
    const log = t.mock.method(console, 'log', () => {});
    const { exit } = mockProcessExit(t);

    checkHash(file, SHA256_ABC);

    assert.deepEqual(log.mock.calls.map((call) => call.arguments), [['Hash does match the file in argument']]);
    assert.equal(exit.mock.callCount(), 0);
});

test('checkHash exits with code 1 when the file has changed', (t) => {
    const { file } = createTestPaths(t);
    writeFileSync(file, 'abcd');
    const log = t.mock.method(console, 'log', () => {});
    const { exit, exitError } = mockProcessExit(t);

    assert.throws(() => checkHash(file, SHA256_ABC), (error) => error === exitError);

    assert.deepEqual(log.mock.calls.map((call) => call.arguments), [['Hash does not match the file in argument']]);
    assert.deepEqual(exit.mock.calls.map((call) => call.arguments), [[1]]);
});
