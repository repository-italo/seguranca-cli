import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const SHA256_ABC = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';

export function createTestPaths(t) {
    const directory = mkdtempSync(join(tmpdir(), 'security-cli-'));
    t.after(() => rmSync(directory, { recursive: true, force: true }));

    return {
        file: join(directory, 'message.txt'),
        privateKey: join(directory, 'private.pem'),
        publicKey: join(directory, 'public.pem'),
        signature: join(directory, 'message.sig'),
    };
}

export function mockProcessExit(t) {
    const exitError = new Error('process.exit was called');
    const exit = t.mock.method(process, 'exit', () => { throw exitError; });
    return { exit, exitError };
}
