# Relatório Técnico — Ferramenta Criptográfica de Integridade e Assinatura Digital

## 7.1 Identificação

**Integrantes:**

- Adriana Alves Tavares
- Fernanda Ferreira Hipólito
- Italo Feitosa Pinheiro

**Turma:** Turma V (8º Período)
**Linguagem:** JavaScript (Node.js v22.12.0+)

---

## 7.2 Descrição da Solução

### Bibliotecas Utilizadas

- **Node.js Crypto (built-in):** Implementação nativa dos algoritmos SHA-256 e Ed25519, garantindo segurança e confiabilidade
- **Commander.js (v15.1.0):** Framework para construção da interface CLI com validação e processamento de argumentos
- **Node.js File System (built-in):** Leitura e escrita binária de arquivos

### Organização do Código

```
src/
├── index.js                 # Entrada principal e definição dos comandos
└── commands/
    ├── generate-keys.js     # Geração de pares de chaves Ed25519
    ├── calculate-hash.js    # Cálculo de hash SHA-256
    ├── check-hash.js        # Comparação de hashes
    ├── sign-file.js         # Geração de assinaturas digitais
    └── verify-signature.js  # Verificação de assinaturas
```

### Principais Decisões Técnicas

1. **Uso de Node.js built-in:** A escolha por utilizar apenas módulos nativos do Node.js elimina dependências desnecessárias, reduzindo superfície de ataque e garantindo compatibilidade em diferentes ambientes.

2. **Framework Commander.js:** Proporciona uma API robusta para construção de CLI com validação automática de argumentos, ajuda integrada e tratamento de erros padronizado.

3. **Leitura Binária:** Todos os arquivos são lidos em modo binário (`readFileSync`) sem conversão de codificação, garantindo que o hash reflita exatamente o conteúdo do arquivo.

4. **Formato PEM Padrão:** As chaves são exportadas em formatos amplamente reconhecidos:
   - Chave privada: PKCS#8 (padrão de criptografia)
   - Chave pública: SubjectPublicKeyInfo (formato X.509)

5. **Assinatura Direta:** A assinatura é aplicada diretamente aos bytes do arquivo, sem pré-hash, como especificado.

---

## 7.3 Funcionalidades Implementadas

| Requisito | Descrição                                                                  | Status          |
| --------- | -------------------------------------------------------------------------- | --------------- |
| **R01**   | Gerar um par de chaves criptográficas Ed25519 (pública e privada)          | ✅ Implementado |
| **R02**   | Calcular o hash SHA-256 de qualquer arquivo informado                      | ✅ Implementado |
| **R03**   | Comparar o hash SHA-256 calculado com um valor de referência               | ✅ Implementado |
| **R04**   | Gerar uma assinatura digital de um arquivo utilizando a chave privada      | ✅ Implementado |
| **R05**   | Verificar uma assinatura digital utilizando a chave pública correspondente | ✅ Implementado |
| **R06**   | Rejeitar assinaturas inválidas, incluindo casos de adulteração do arquivo  | ✅ Implementado |

**Tratamento de Erros:** A ferramenta implementa validação robusta para:

- Arquivos inexistentes
- Caminhos inválidos
- Chaves incompatíveis
- Assinaturas inválidas
- Permissões insuficientes

---

## 7.4 Testes Realizados

| ID Teste | Descrição                                          | Resultado Esperado                                                 | Status    | Evidência                        |
| -------- | -------------------------------------------------- | ------------------------------------------------------------------ | --------- | -------------------------------- |
| **TI01** | Calcular SHA-256 de um arquivo                     | Hash correto em 64 caracteres hexadecimais minúsculos              | ✅ Passou | `tests/calculate-hash.test.js`   |
| **TI02** | Modificar o arquivo e comparar com o hash original | Divergência identificada (exit code 1)                             | ✅ Passou | `tests/check-hash.test.js`       |
| **TI03** | Gerar um par de chaves Ed25519                     | Arquivos PEM válidos nos formatos PKCS#8 e SubjectPublicKeyInfo    | ✅ Passou | `tests/generate-keys.test.js`    |
| **TI04** | Assinar e verificar o arquivo original             | Assinatura válida com mensagem "Valid signature" (exit code 0)     | ✅ Passou | `tests/verify-signature.test.js` |
| **TI05** | Alterar o arquivo após a assinatura                | Assinatura inválida com mensagem "Invalid signature" (exit code 1) | ✅ Passou | `tests/verify-signature.test.js` |
| **TI06** | Verificar utilizando outra chave pública           | Assinatura inválida com mensagem "Invalid signature" (exit code 1) | ✅ Passou | `tests/verify-signature.test.js` |

**Como executar os testes:**

```bash
npm test
```

Todos os testes automatizados utilizam arquivos fictícios sem dados pessoais e validam o funcionamento correto de cada requisito.

---

## 7.5 Análise Técnica e Conclusão

### Limitações da Ferramenta

1. **Ausência de Senha nas Chaves Privadas:** As chaves privadas são armazenadas sem proteção por senha. Para produção, seria necessário implementar derivação de chave (KDF) com algoritmos como PBKDF2 ou Argon2.

2. **Sem Verificação de Integridade de Chaves:** A ferramenta não valida a estrutura ou integridade das chaves antes de usá-las.

3. **Falta de Revogação de Certificados:** Não há mecanismo para revogar ou invalidar chaves comprometidas.

4. **Sem Auditoria de Operações:** Não são registradas operações realizadas (logs de assinatura, verificação, etc.).

5. **Sem Interface Web:** A ferramenta é apenas CLI, limitando acessibilidade para usuários finais.

### Respostas às Questões Técnicas

#### 1. Por que um hash SHA-256 isolado não comprova a autoria de um documento?

Um hash SHA-256 é uma **função de autenticação de dados**, não de autoria. Qualquer pessoa que tenha acesso ao arquivo pode calcular o mesmo hash. O hash apenas prova que o arquivo não foi alterado, mas não prova quem o criou. Para comprovar autoria, é necessário uma **assinatura digital** que combine o hash com uma chave privada exclusiva do autor. Apenas o possuidor da chave privada consegue gerar uma assinatura válida.

#### 2. Qual é a função das chaves pública e privada na assinatura digital?

- **Chave Privada:** Conhecida apenas pelo autor/remetente. É usada para **assinar** o documento, criando uma assinatura única que prova que o autor conhece a chave privada.
- **Chave Pública:** Conhecida por todos. É usada para **verificar** a assinatura. Se a assinatura foi criada com a chave privada correspondente, apenas a chave pública associada conseguirá verificá-la com sucesso.

Este sistema cria um par interdependente: a chave pública é a "contraparte" matemática da chave privada, formando um sistema assimétrico onde é impossível forjar uma assinatura válida sem a chave privada.

#### 3. Por que a alteração de um documento assinado invalida sua assinatura?

A assinatura é calculada sobre o **hash específico do arquivo original**. Quando o arquivo é alterado, seu hash muda. O algoritmo Ed25519 verifica se a assinatura corresponde ao hash do arquivo atual. Como o hash é diferente, a assinatura não corresponde mais, sendo marcada como inválida. Isso garante que qualquer modificação, por menor que seja, invalida a assinatura e é detectada imediatamente.

Tecnicamente: a verificação falha porque `verifySync(publicKey, file_content, signature)` compara o hash do conteúdo atual com o hash que foi usado para gerar a assinatura. Se não coincidem, a verificação retorna `false`.

#### 4. Quais cuidados adicionais seriam necessários para utilizar a solução em produção?

**Segurança de Chaves:**

- Implementar proteção com senha (encryption at rest) para chaves privadas
- Armazenar chaves em Hardware Security Module (HSM) ou cofre de secrets
- Rotação periódica de chaves
- Implementar controle de acesso rigoroso

**Auditoria e Conformidade:**

- Registrar todas as operações de assinatura e verificação (logs auditáveis)
- Implementar timestamps confiáveis para evidência de quando os documentos foram assinados
- Manter histórico de versões das chaves

**Escalabilidade:**

- Implementar API REST/GraphQL para integração com outros sistemas
- Usar cache para operações de verificação frequentes
- Implementar fila de processamento para operações em batch

**Certificados e Padrões:**

- Integrar com infraestrutura de chave pública (PKI) existente
- Usar certificados X.509 para autenticação das chaves
- Implementar OCSP ou CRL para revogação de certificados

**Backup e Recuperação:**

- Implementar backup criptografado de chaves privadas
- Plano de recuperação de desastres
- Mecanismo de escrow de chaves para cenários de perda total

---

**Conclusão:** A ferramenta cumpre todos os requisitos especificados e demonstra corretamente os conceitos de integridade de dados (hash) e autenticação de autoria (assinatura digital). Com as melhorias sugeridas acima, seria adequada para ambientes de produção com alto rigor de segurança.
