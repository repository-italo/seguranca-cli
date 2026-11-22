import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 *
 * @param {string} documentPath
 */
export function calculateHash(documentPath) {
    const fileContent = readFileSync(documentPath);
    const hash = createHash('sha256').update(fileContent);
    console.log(hash.digest('hex'));
}