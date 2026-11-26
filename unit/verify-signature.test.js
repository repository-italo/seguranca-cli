import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { test } from 'node:test';
import { verifySignature } from '../src/commands/verify-signature.js';
import { createTestPaths, mockProcessExit } from './helpers.js';

function writeSignedFixture(paths) {
    const { privateKey, publicKey } = generateKeyPairSync('ed25519');
    const content = Buffer.from('abc');
    writeFileSync(paths.file, content);
    writeFileSync(paths.publicKey, publicKey.export({ format: 'pem', type: 'spki' }));
    writeFileSync(paths.signature, sign(null, content, privateKey));
}

test('verifySignature accepts a valid signature', (t) => {
    const paths = createTestPaths(t);
    writeSignedFixture(paths);
    const log = t.mock.method(console, 'log', () => {});
    const { exit } = mockProcessExit(t);

    verifySignature(paths.file, paths.publicKey, paths.signature);

    assert.deepEqual(log.mock.calls.map((call) => call.arguments), [['Valid signature']]);
    assert.equal(exit.mock.callCount(), 0);
});

test('verifySignature exits with code 1 when the file has changed', (t) => {
    const paths = createTestPaths(t);
    writeSignedFixture(paths);
    writeFileSync(paths.file, 'abcd');
    const log = t.mock.method(console, 'log', () => {});
    const { exit, exitError } = mockProcessExit(t);

    assert.throws(() => verifySignature(paths.file, paths.publicKey, paths.signature), (error) => error === exitError);

    assert.deepEqual(log.mock.calls.map((call) => call.arguments), [['Invalid signature']]);
    assert.deepEqual(exit.mock.calls.map((call) => call.arguments), [[1]]);
});
