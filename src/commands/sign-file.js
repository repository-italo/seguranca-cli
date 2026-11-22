import { readFileSync, writeFileSync } from "node:fs";
import { sign } from "node:crypto";
/**
 *
 * @param {string} filePath
 * @param {string} privateKeyPath
 * @param {string} signaturePath
 */
export function signFile(filePath, privateKeyPath, signaturePath) {
    const privateKey = readFileSync(privateKeyPath);
    const fileContent = readFileSync(filePath);
    const signFile = sign('ED25519', fileContent, privateKey);
    writeFileSync(signaturePath, signFile);
}