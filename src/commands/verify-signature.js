import { createPublicKey, verify } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 *
 * @param {string} filePath
 * @param {string} publicKeyPath
 * @param {string} signaturePath
 */
export function verifySignature(filePath, publicKeyPath, signaturePath){
    const fileContent = readFileSync(filePath);
    const publicKeyContent = readFileSync(publicKeyPath);
    const publicKey = createPublicKey({ key: publicKeyContent, format: 'pem' });
    const signature = readFileSync(signaturePath);

    if (publicKey.asymmetricKeyType !== 'ed25519' || !verify(null, fileContent, publicKey, signature)) {
        console.log('Invalid signature');
        process.exit(1);
    }
    console.log('Valid signature');

}
