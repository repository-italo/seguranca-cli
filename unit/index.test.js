import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { closeSync, openSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createTestPaths } from './helpers.js';

const entryPoint = fileURLToPath(new URL('../src/index.js', import.meta.url));

function runCli(t, args) {
    const { file } = createTestPaths(t);
    const outputFile = openSync(file, 'w');
    try {
        const result = spawnSync(process.execPath, [entryPoint, ...args], {
            stdio: ['ignore', outputFile, outputFile],
        });
        assert.ifError(result.error);
        return { status: result.status, output: readFileSync(file, 'utf8') };
    } finally {
        closeSync(outputFile);
    }
}

test('CLI help lists the five commands', (t) => {
    const { status, output } = runCli(t, ['--help']);

    assert.equal(status, 0, output);
    for (const command of ['keygen', 'hash', 'check', 'sign', 'verify']) {
        assert.match(output, new RegExp(`^\\s+${command} <`, 'm'));
    }
});

test('the CLI rejects the hash command without a file path', (t) => {
    const { status, output } = runCli(t, ['hash']);

    assert.equal(status, 1, output);
    assert.match(output, /missing required argument 'filePath'/);
});
