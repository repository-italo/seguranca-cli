#!/usr/bin/env node
import { program } from 'commander';
import { generateKeys } from './commands/generate-keys.js';
import { calculateHash } from './commands/calculate-hash.js';
import { checkHash } from './commands/check-hash.js';
import { signFile } from './commands/sign-file.js';
import { verifySignature } from './commands/verify-signature.js';

program
    .name('seguranca')
    .description('CLI para operações de segurança')
    .version('1.0.0');

program
    .command('keygen <privateKeyPath> <publicKeyPath>')
    .description('Gerar par de chaves ED25519')
    .action((privateKeyPath, publicKeyPath) => {
        generateKeys(privateKeyPath, publicKeyPath);
        process.exit(0);
    });

program
    .command('hash <filePath>')
    .description('Calcular o hash SHA-256 de qualquer arquivo informado')
    .action((filePath) => {
        calculateHash(filePath);
        process.exit(0);
    })

program
    .command('check <filePath> <referenceHash>')
    .description('Comparar o hash SHA-256 calculado com um valor de referência')
    .action((filePath, referenceHash) => {
        checkHash(filePath, referenceHash)
        process.exit(0);
    });

program
    .command('sign <filePath> <privateKeyPath> <signaturePath>')
    .description('Gerar uma assinatura digital de um arquivo utilizando a chave privada')
    .action((filePath, privateKeyPath, signaturePath) => {
        signFile(filePath, privateKeyPath, signaturePath);
        process.exit(0);
    });

program
    .command('verify <filePath> <publicKeyPath> <signaturePath>')
    .description('Verificar uma assinatura digital utilizando a chave pública correspondente')
    .action((filePath, publicKeyPath, signaturePath) => {
        verifySignature(filePath, publicKeyPath, signaturePath);
        process.exit(0);
    });


program.parse(process.argv);