<div align="center">
  <img src="./icons/icon.png" alt="OpenOrbit Icon" width="128">
</div>

# OpenOrbit App

<div align="center">

  ![GitHub repo size](https://img.shields.io/github/repo-size/diegoarauj0/openorbit-app?style=for-the-badge)
  ![GitHub License](https://img.shields.io/github/license/diegoarauj0/openorbit-app?style=for-the-badge)

  ![Deno](https://img.shields.io/badge/Deno-000000?style=for-the-badge&logo=deno&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![WebSocket](https://img.shields.io/badge/WebSocket-010101?style=for-the-badge&logo=socketdotio&logoColor=white)

</div>

## 📑 Sumário

- [Visão geral](#-visão-geral)
- [Tecnologias](#️-tecnologias)
- [Arquitetura](#️-arquitetura)
- [Recursos](#-recursos)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Executando o OpenOrbit](#️-executando-o-openorbit)
- [Replays e compatibilidade](#-replays-e-compatibilidade)
- [Segurança e limitações](#️-segurança-e-limitações)
- [Projetos relacionados](#-projetos-relacionados)
- [Licença](#-licença)

## 📚 Visão geral

OpenOrbit é uma aplicação de comunicação descentralizada entre peers, utilizando servidores Replay como camada de transporte e descoberta.

Cada usuário possui uma identidade criptográfica própria, representada por um par de chaves. Através dos servidores Replay, os usuários podem descobrir outros peers, estabelecer relações de contato e trocar mensagens.

Os servidores Replay atuam como intermediários no transporte de eventos, sem a necessidade de armazenar permanentemente as mensagens ou manter um cadastro centralizado de usuários.

> **Status:** `0.1.0-beta.0` — MVP beta.  
> **Protocolo Replay:** `1.0.0`.

## 🖥️ Tecnologias

| Tecnologia | Função |
| --- | --- |
| ⚛️ **React 19** | Biblioteca utilizada para construir a interface da aplicação. |
| ⚡ **Vite 8** | Ferramenta utilizada para desenvolvimento e build do frontend. |
| 🟦 **TypeScript** | Linguagem utilizada em toda a aplicação, adicionando tipagem estática. |
| 🦕 **Deno** | Runtime e gerenciador de dependências utilizado no projeto. |
| 💅 **styled-components** | Estilização dos componentes utilizando CSS-in-JS. |
| 🔄 **TanStack Query** | Gerenciamento de operações assíncronas e estado de consultas. |
| 🧭 **React Router** | Gerenciamento de rotas e navegação. |
| 🌍 **i18next** | Internacionalização da aplicação. |
| 🔌 **WebSocket** | Comunicação em tempo real com os servidores Replay. |

## 🏗️ Arquitetura

O OpenOrbit é composto por uma aplicação cliente e servidores Replay independentes.

| Componente | Descrição |
| --- | --- |
| 🌐 **OpenOrbit App** | Aplicação cliente responsável pela interface, identidade dos peers, gerenciamento de contatos e conversas. |
| 🔁 **Replay Server** | Servidor responsável pelo transporte e replicação de eventos entre peers conectados. |
| 🔐 **Camada criptográfica** | Responsável pelo estabelecimento de chaves e proteção da comunicação entre peers. |

### Fluxo de comunicação

1. O usuário configura sua identidade criptográfica.
2. O cliente estabelece conexão e autenticação com um ou mais servidores Replay.
3. Os peers conectados aos servidores podem ser descobertos.
4. Um usuário pode enviar um convite de contato para outro peer.
5. Após a aceitação e o estabelecimento da comunicação criptográfica, os peers podem trocar mensagens.
6. As mensagens são transportadas pelos servidores Replay, enquanto os dados locais são persistidos pelo cliente.

## 🔎 Recursos

| Recurso | Descrição |
| --- | --- |
| 🔑 **Identidade criptográfica** | Geração e importação de pares de chaves para identificar os peers. |
| 🔁 **Gerenciamento de Replays** | Cadastro, edição e remoção de servidores Replay. |
| 🔌 **Conexões WebSocket** | Conexão com servidores utilizando `ws://` e `wss://`. |
| 🔐 **Autenticação** | Autenticação do cliente nos servidores Replay. |
| 👥 **Descoberta de peers** | Consulta de outros usuários conectados aos servidores Replay. |
| 🤝 **Convites de contato** | Envio, recebimento, aceitação e rejeição de solicitações de contato. |
| 💬 **Mensagens** | Envio e recebimento de mensagens entre peers. |
| 🔒 **Criptografia** | Utilização de tecnologias criptográficas para proteger a comunicação. |
| 💾 **Persistência local** | Armazenamento de dados utilizando IndexedDB. |
| 🌍 **Internacionalização** | Interface disponível em `pt-BR`, `en-US` e `es-ES`. |

## ✅ Pré-requisitos

Para executar o projeto, você precisará de:

- **Deno** — runtime JS.

## 🚀 Instalação

```bash
# Clone o repositório
git clone https://github.com/diegoarauj0/openorbit-app.git

# Entre no diretório
cd openorbit-app
```

Não é necessário configurar banco de dados ou serviços externos para executar o cliente localmente.

## ▶️ Executando o OpenOrbit

### 🦕 Com Deno

Inicie o servidor de desenvolvimento:

```bash
deno task dev
```

Gere o build de produção:

```bash
deno task build
```

Execute uma prévia do build:

```bash
deno task preview
```

### 📜 Comandos úteis

| Comando | Descrição |
| --- | --- |
| `deno task dev` | Inicia o servidor de desenvolvimento. |
| `deno task build` | Gera o build de produção. |
| `deno task preview` | Executa uma prévia do build. |
| `deno task lint` | Executa a análise estática do código. |
| `deno task format` | Formata os arquivos do projeto. |
| `deno task format:check` | Verifica a formatação dos arquivos. |

## 🔁 Replays e compatibilidade

O OpenOrbit utiliza servidores Replay como camada de transporte e descoberta de peers.

As conexões são estabelecidas através de WebSocket, utilizando os protocolos `ws://` ou `wss://`.

Antes de aceitar um servidor, o cliente consulta o endpoint HTTP `GET /server`, utilizando o mesmo host do Replay e convertendo o protocolo WebSocket para HTTP.

### Informações do servidor

Exemplo de resposta esperada:

```json
{
  "version": "1.0.0",
  "protocol_version": "1.0.0",
  "server_name": "openorbit-reply",
  "location": "BR"
}
```

| Campo | Descrição |
| --- | --- |
| `version` | Versão da implementação do servidor. |
| `protocol_version` | Versão do protocolo Replay implementada pelo servidor. |
| `server_name` | Nome do servidor. |
| `location` | Localização informada pelo servidor. |

Os campos `server_name`, `version` e `location` podem ser `null`.

### Compatibilidade de protocolo

A compatibilidade entre o cliente e o servidor Replay é validada utilizando versionamento semântico.

| Diferença | Comportamento |
| --- | --- |
| **Patch** (`0.0.x`) | Ignorada. |
| **Minor** (`0.x.0`) | Conexão permitida, com aviso ao usuário. |
| **Major** (`x.0.0`) | Conexão recusada por incompatibilidade. |

Essa validação permite que servidores com pequenas diferenças de implementação continuem sendo utilizados, enquanto incompatibilidades maiores são bloqueadas.

## 🖥️ OpenOrbit Desktop

Além da versão web, o OpenOrbit também pode ser distribuído como uma aplicação desktop para Linux e Windows.

A versão desktop utiliza o **Deno Desktop**, com backend baseado em WebView. Dessa forma, a aplicação reutiliza a interface React existente, sem precisar manter uma implementação separada para desktop.

### Plataformas suportadas

| Plataforma | Formato | Arquitetura |
| --- | --- | --- |
| 🐧 Linux | `.deb` | x86_64 |
| 🐧 Linux | `.AppImage` | x86_64 |
| 🪟 Windows | `.exe` | x86_64 |
| 🪟 Windows | `.msi` | x86_64 |

### Identificação da aplicação

| Propriedade | Valor |
| --- | --- |
| Nome | `Open Orbit` |
| Identificador | `com.diegoarauj0.openorbit` |
| Backend | `WebView` |
| Repositório | [openorbit-app](https://github.com/diegoarauj0/openorbit-app) |

### Gerando os builds

Os comandos de build utilizam a variável `VITE_APP_PLATFORM=desktop` para identificar a plataforma desktop durante a compilação.

**Linux**

```bash
# Gera os pacotes DEB e AppImage
deno task build:linux

# Apenas DEB
deno task build:linux:deb

# Apenas AppImage
deno task build:linux:appimage
```

**Windows**

```bash
# Gera os pacotes EXE e MSI
deno task build:win

# Apenas EXE
deno task build:win:exe

# Apenas MSI
deno task build:win:msi
```

Os arquivos gerados são organizados no diretório `dist-desktop/`, separados por plataforma e formato de distribuição.

[Baixar a versão mais recente](https://github.com/diegoarauj0/openorbit-app/releases/latest)

### Relatórios de erros

## ⚠️ Segurança e limitações

O projeto ainda está em estágio beta. Algumas limitações conhecidas:

- **Armazenamento de chaves:** a chave privada é armazenada localmente sem proteção em repouso.
- **Reconexão:** ainda podem ocorrer casos de borda durante processos de reconexão e reautenticação.
- **Recuperação de eventos:** a retomada de eventos após quedas de conexão ainda possui limitações.
- **Testes automatizados:** ainda não existe uma suíte de testes automatizados configurada neste repositório.

O projeto continua em desenvolvimento, e mudanças na implementação e no protocolo podem ocorrer durante o período beta.

## 🔗 Projetos relacionados

| Projeto | Descrição |
| --- | --- |
| [openorbit-replay](https://github.com/diegoarauj0/openorbit-replay) | Implementação do servidor Replay, responsável pelo transporte e replicação de eventos entre peers. |

## 📄 Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE) para mais informações.
