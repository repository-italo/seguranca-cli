import { generateKeyPairSync } from 'node:crypto';
import { writeFileSync } from 'node:fs';

/**
 *
 * @param {string} privateKeyPath
 * @param {string} publicKeyPath
 */
export function generateKeys (privateKeyPath = 'private.pem', publicKeyPath = 'public.pem') {
    const { privateKey, publicKey } = generateKeyPairSync('ed25519');

    writeFileSync(privateKeyPath, privateKey.export({
        format: 'pem',
        type: 'pkcs8'
    }));

    writeFileSync(publicKeyPath, publicKey.export({
        format: 'pem',
        type: 'spki'
    }))
}

