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

    if (!verify('ed25519', fileContent, publicKey, signature)) {
        console.log('Assinatura inválida');
        process.exit(1);
    }
    console.log('Assinatura válida!');

}