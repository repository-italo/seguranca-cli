#!/usr/bin/env node
import { program } from 'commander';
import { generateKeys } from './commands/generate-keys.js';
import { calculateHash } from './commands/calculate-hash.js';
import { checkHash } from './commands/check-hash.js';
import { signFile } from './commands/sign-file.js';
import { verifySignature } from './commands/verify-signature.js';

program
    .name('seguranca')
    .description('Command-line tool for file integrity and digital signatures')
    .version('1.0.0');

program
    .command('keygen <privateKeyPath> <publicKeyPath>')
    .description('Generate an Ed25519 key pair')
    .action((privateKeyPath, publicKeyPath) => {
        generateKeys(privateKeyPath, publicKeyPath);
        process.exit(0);
    });

program
    .command('hash <filePath>')
    .description('Calculate the SHA-256 hash of a file')
    .action((filePath) => {
        calculateHash(filePath);
        process.exit(0);
    })

program
    .command('check <filePath> <referenceHash>')
    .description('Compare the SHA-256 hash of a file with a reference hash')
    .action((filePath, referenceHash) => {
        checkHash(filePath, referenceHash)
        process.exit(0);
    });

program
    .command('sign <filePath> <privateKeyPath> <signaturePath>')
    .description('Sign a file with a private key')
    .action((filePath, privateKeyPath, signaturePath) => {
        signFile(filePath, privateKeyPath, signaturePath);
        process.exit(0);
    });

program
    .command('verify <filePath> <publicKeyPath> <signaturePath>')
    .description('Verify a file signature with the corresponding public key')
    .action((filePath, publicKeyPath, signaturePath) => {
        verifySignature(filePath, publicKeyPath, signaturePath);
        process.exit(0);
    });


program.parse(process.argv);
