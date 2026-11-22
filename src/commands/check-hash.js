import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 *
 * @param {string} filePath
 * @param {string} referenceHash
 */
export function checkHash(filePath, referenceHash) {
    const fileContent = readFileSync(filePath);
    const hash = createHash('sha256').update(fileContent).digest('hex');

    if (hash !== referenceHash) {
        console.log('Hash does not match the file in argument');
        process.exit(1);
    }

    console.log('Hash does match the file in argument');

}