import assert from 'node:assert/strict';
import { createPrivateKey, createPublicKey } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { generateKeys } from '../src/commands/generate-keys.js';
import { createTestPaths } from './helpers.js';

test('generateKeys writes a matching Ed25519 key pair in PEM format', (t) => {
    const paths = createTestPaths(t);

    generateKeys(paths.privateKey, paths.publicKey);

    const privateKey = createPrivateKey(readFileSync(paths.privateKey));
    const publicKeyPem = readFileSync(paths.publicKey, 'utf8');
    assert.equal(privateKey.asymmetricKeyType, 'ed25519');
    assert.match(publicKeyPem, /^-----BEGIN PUBLIC KEY-----/);
    assert.equal(createPublicKey(privateKey).export({ format: 'pem', type: 'spki' }), publicKeyPem);
});
