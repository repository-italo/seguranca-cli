import assert from 'node:assert/strict';
import { generateKeyPairSync, verify } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';
import { signFile } from '../src/commands/sign-file.js';
import { createTestPaths } from './helpers.js';

test('signFile writes a verifiable Ed25519 signature for a binary file', (t) => {
    const paths = createTestPaths(t);
    const { privateKey, publicKey } = generateKeyPairSync('ed25519');
    const content = Buffer.from([0, 128, 255]);
    writeFileSync(paths.file, content);
    writeFileSync(paths.privateKey, privateKey.export({ format: 'pem', type: 'pkcs8' }));

    signFile(paths.file, paths.privateKey, paths.signature);

    const signature = readFileSync(paths.signature);
    assert.equal(signature.length, 64);
    assert.equal(verify(null, content, publicKey, signature), true);
});
