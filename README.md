# Segurança CLI

Ferramenta de linha de comando em Node.js para calcular e comparar hashes SHA-256, gerar chaves Ed25519, assinar arquivos e verificar assinaturas digitais.

## Integrantes

- Adriana Alves Tavares
- Fernanda Ferreira Hipólito
- Italo Feitosa Pinheiro

**Turma:** Turma V (8º Período)

## Instalação

Requisitos: Node.js 22.12.0 ou superior e npm.

Na raiz do projeto, instale as dependências e consulte a ajuda.

```bash
npm ci
npm run seguranca -- --help
```

## Comandos

Execute os comandos na raiz do projeto. O `--` encaminha os argumentos para a CLI.

| Comando                                                                  | O que faz                                                 |
| ------------------------------------------------------------------------ | --------------------------------------------------------- |
| `npm run seguranca -- hash <arquivo>`                                    | Exibe o hash SHA-256 do arquivo em hexadecimal minúsculo. |
| `npm run seguranca -- check <arquivo> <hash-de-referencia>`              | Compara o hash do arquivo com o valor fornecido.          |
| `npm run seguranca -- keygen <chave-privada.pem> <chave-publica.pem>`    | Gera um par de chaves Ed25519 em formato PEM.             |
| `npm run seguranca -- sign <arquivo> <chave-privada.pem> <assinatura>`   | Grava a assinatura digital do arquivo em formato binário. |
| `npm run seguranca -- verify <arquivo> <chave-publica.pem> <assinatura>` | Verifica a assinatura com a chave pública.                |

`check` compara o texto do hash exatamente como foi fornecido. `check` e `verify` retornam código `0` em caso de sucesso e `1` quando o hash diverge ou a assinatura é inválida, respectivamente. Os comandos que gravam arquivos sobrescrevem destinos existentes.

## Exemplo de uso

Crie um arquivo de exemplo em um diretório temporário e compare seu hash com o SHA-256 conhecido do conteúdo `abc`.

```bash
exemplo=$(mktemp -d)
printf 'abc' > "$exemplo/mensagem.txt"

npm run seguranca -- hash "$exemplo/mensagem.txt"
npm run seguranca -- check "$exemplo/mensagem.txt" ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad
```

Gere o par de chaves, assine o arquivo com a chave privada e verifique a assinatura com a chave pública.

```bash
npm run seguranca -- keygen "$exemplo/privada.pem" "$exemplo/publica.pem"
npm run seguranca -- sign "$exemplo/mensagem.txt" "$exemplo/privada.pem" "$exemplo/mensagem.sig"
npm run seguranca -- verify "$exemplo/mensagem.txt" "$exemplo/publica.pem" "$exemplo/mensagem.sig"
```

O comando `verify` deve exibir `Valid signature`. Altere o arquivo e execute `verify` novamente para ver a mensagem `Invalid signature`. A chave privada é gravada sem senha. Guarde-a em um local de acesso restrito e mantenha-a fora do Git.

## Testes unitários

```bash
npm test
```

Os testes ficam em `unit/`, com um arquivo `*.test.js` para cada módulo JavaScript em `src/`. Os testes dos cinco comandos chamam suas funções diretamente. `unit/index.test.js` verifica a ajuda e a validação de argumentos na entrada da CLI.

Para rodar apenas os testes de um módulo, informe o arquivo correspondente.

```bash
npm test -- unit/calculate-hash.test.js
```
