import { readFileSync, writeFileSync } from "node:fs";
import { createPrivateKey, sign } from "node:crypto";
/**
 *
 * @param {string} filePath
 * @param {string} privateKeyPath
 * @param {string} signaturePath
 */
export function signFile(filePath, privateKeyPath, signaturePath) {
    const privateKey = createPrivateKey(readFileSync(privateKeyPath));
    if (privateKey.asymmetricKeyType !== 'ed25519') {
        throw new TypeError('The private key must be Ed25519');
    }

    const fileContent = readFileSync(filePath);
    const signature = sign(null, fileContent, privateKey);
    writeFileSync(signaturePath, signature);
}
