# OpenOrbit App

Aplicação web do OpenOrbit (cliente) para troca de mensagens entre peers usando replays como camada de transporte/descoberta.

> Status: **`0.1.0-beta.0`** (MVP beta). O protocolo de replay permanece em **`1.0.0`**.

## O que o app faz

- Geração/importação de par de chaves (identidade do peer).
- Cadastro e gerenciamento de replays (`ws://` / `wss://`).
- Conexão e autenticação com replays.
- Consulta de peers conectados a um replay.
- Envio/aceite de convite de contato.
- Conversa entre peers (envio e recebimento de mensagens).
- Interface com i18n (`pt-BR`, `en-US`, `es-ES`).

## Stack

- React 19 + TypeScript
- Vite 8
- styled-components
- TanStack Query
- React Router
- i18next / react-i18next
- WebCrypto / HPKE / Noble (chaves e criptografia)
- IndexedDB (`idb`) para armazenamento local

## Pré-requisitos

- **Deno** (recomendado, pois o projeto já possui `deno.json`/`deno.lock`) ou
- **Node.js** + gerenciador de pacotes npm

## Como rodar

### Com Deno

```bash
deno task dev
```

Build:

```bash
deno task build
```

Preview:

```bash
deno task preview
```

Lint:

```bash
deno task lint
```

Formato:

```bash
deno task format
deno task format:check
```

### Com npm

```bash
npm install
npm run dev
```

Outros scripts:

```bash
npm run build
npm run preview
npm run lint
npm run format
npm run format:check
```

## Estrutura do projeto

```text
src/
  app/        # bootstrap da aplicação (router, providers, i18n, layout)
  features/   # funcionalidades (replays, peers, conversations, settings, auth...)
  shared/     # componentes, serviços, estilos e utilitários compartilhados
public/
  locales/    # traduções (pt-BR, en-US, es-ES)
```

## Replays e compatibilidade de protocolo

O app conecta em replays via WebSocket (`ws://` ou `wss://`). Para validar o servidor, o app consulta o endpoint HTTP `GET /server` no mesmo host do replay (convertendo `ws/wss` para `http/https`).

Exemplo de resposta esperada:

```json
{
  "version": "1.0.0",
  "protocol_version": "1.0.0",
  "server_name": "openorbit-reply",
  "location": "BR"
}
```

Observações:
- `server_name`, `version` e `location` podem ser `null`.
- `protocol_version` é usado para validar compatibilidade.

Regra de compatibilidade (app x replay):
- **Patch diferente** (`0.0.x`): ignorado.
- **Minor diferente** (`0.x.0`): replay aceito, com aviso ao usuário.
- **Major diferente** (`x.0.0`): replay recusado (incompatível).

## Limitações conhecidas (beta)

- A chave privada é armazenada localmente sem proteção em repouso (decisão atual de MVP).
- Podem ocorrer casos de borda em reconexão/reautenticação e retomada de eventos após quedas.
- Não há suíte de testes automatizados configurada neste repositório no momento.

## Projetos relacionados

- [openorbit-reply](../openorbit-reply) — servidor replay usado pelo app.

## Licença

Arquivo de licença ainda não definido neste repositório.
