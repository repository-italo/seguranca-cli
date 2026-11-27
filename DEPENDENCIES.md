# Dependências do Projeto

## Dependências de Produção

| Dependência | Versão | Descrição |
|-------------|--------|-----------|
| **commander** | ^15.1.0 | Framework para construção de interfaces CLI |

## Dependências de Desenvolvimento

| Dependência | Versão | Descrição |
|-------------|--------|-----------|
| **@types/node** | ^26.6.6 | Tipagem TypeScript para Node.js |

## Dependências do Sistema

- **Node.js** ≥ 22.12.0 — Runtime JavaScript
- **npm** ≥ 10.0.0 — Gerenciador de pacotes

## Dependências Nativas (Node.js Built-in)

As seguintes bibliotecas nativas do Node.js são utilizadas:

- **crypto** — Operações criptográficas (SHA-256, Ed25519)
- **fs** — Sistema de arquivos (leitura e escrita)
- **path** — Manipulação de caminhos de arquivo

## Instalação

Execute na raiz do projeto:

```bash
npm ci
```

Este comando instalará exatamente as versões especificadas em `package-lock.json`.

## Versão do Node.js

Recomendado: Node.js v22.12.0 ou superior

Verificar a versão instalada:

```bash
node --version
```

## Sem Dependências Criptográficas Externas

A ferramenta utiliza apenas a biblioteca criptográfica nativa do Node.js, eliminando a necessidade de dependências externas como OpenSSL, libsodium ou bibliotecas similares. Isto oferece:

✅ **Segurança:** Menos dependências = menor superfície de ataque  
✅ **Compatibilidade:** Funciona em qualquer sistema com Node.js v22+  
✅ **Performance:** Sem overhead de chamadas externas  
✅ **Manutenibilidade:** Menos falhas potenciais
