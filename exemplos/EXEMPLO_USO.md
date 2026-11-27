# Exemplos de Uso da Ferramenta Segurança CLI

## Preparação do Ambiente

Instale as dependências do projeto:

```bash
npm ci
```

## 1. Calcular Hash SHA-256

Calcule o hash SHA-256 de um arquivo:

```bash
npm run seguranca -- hash documento.txt
```

**Saída esperada:**
```
ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad
```

## 2. Comparar Hashes

Verifique se o hash do arquivo corresponde a um valor de referência:

```bash
npm run seguranca -- check documento.txt ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad
```

**Saída em caso de correspondência:**
```
Match
```

**Saída em caso de divergência:**
```
No match
```

**Código de saída:** `0` (sucesso) ou `1` (falha)

## 3. Gerar Pares de Chaves

Gere um novo par de chaves Ed25519:

```bash
npm run seguranca -- keygen chave_privada.pem chave_publica.pem
```

Este comando cria dois arquivos:
- `chave_privada.pem` — Chave privada em formato PKCS#8 (manter segura!)
- `chave_publica.pem` — Chave pública em formato SubjectPublicKeyInfo

## 4. Assinar um Arquivo

Gere uma assinatura digital de um documento:

```bash
npm run seguranca -- sign documento.txt chave_privada.pem assinatura.sig
```

Isto cria um arquivo `assinatura.sig` contendo os 64 bytes da assinatura Ed25519.

## 5. Verificar uma Assinatura

Verifique se uma assinatura é válida:

```bash
npm run seguranca -- verify documento.txt chave_publica.pem assinatura.sig
```

**Saída em caso de assinatura válida:**
```
Valid signature
```

**Saída em caso de assinatura inválida:**
```
Invalid signature
```

**Código de saída:** `0` (válido) ou `1` (inválido/erro)

---

## Fluxo Completo de Exemplo

```bash
# 1. Criar um arquivo de teste
printf 'Este é um documento confidencial.' > documento.txt

# 2. Calcular seu hash
npm run seguranca -- hash documento.txt

# 3. Gerar um par de chaves
npm run seguranca -- keygen privada.pem publica.pem

# 4. Assinar o documento com a chave privada
npm run seguranca -- sign documento.txt privada.pem documento.sig

# 5. Verificar a assinatura com a chave pública
npm run seguranca -- verify documento.txt publica.pem documento.sig

# 6. Tentar modificar o documento e verificar novamente
printf 'Este é um documento modificado.' > documento.txt
npm run seguranca -- verify documento.txt publica.pem documento.sig
# Resultado: Invalid signature
```

---

## Casos de Uso Educacionais

### Validação de Certificados Acadêmicos

```bash
# Instituição gera chaves
npm run seguranca -- keygen /secure/keys/instituicao_privada.pem /shared/keys/instituicao_publica.pem

# Assina o certificado
npm run seguranca -- sign certificado_aluno.pdf /secure/keys/instituicao_privada.pem certificado.sig

# Aluno verifica autenticidade
npm run seguranca -- verify certificado_aluno.pdf /shared/keys/instituicao_publica.pem certificado.sig
```

### Auditoria de Integridade

```bash
# Sistema cria inventário de hashes
for file in *.pdf; do
  npm run seguranca -- hash "$file" >> inventario_hashes.txt
done

# Verificação posterior
while read -r filename hash; do
  npm run seguranca -- check "$filename" "$hash"
done < inventario_hashes.txt
```

## Notas de Segurança

⚠️ **Importante:**
- A chave privada é armazenada **sem proteção por senha**. Guarde-a em local seguro.
- Não adicione a chave privada ao repositório Git (use `.gitignore`).
- Apenas o possuidor legítimo da chave privada deve ter acesso a ela.
- Uma vez assinado, qualquer alteração no arquivo invalida a assinatura.
