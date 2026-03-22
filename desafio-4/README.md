# Desafio 4 - Autenticação Server Side e Formulário de Leads

## Objetivo

Implementar um fluxo de autenticação server side para consumo de APIs transacionais protegidas por token OAuth JWT (expiração de 1 hora), além da página de cadastro de leads consumindo múltiplos endpoints com boa performance.

---

## Escolha de stack: Next.js (App Router) em vez de Vite

Para este desafio, a escolha foi **Next.js** por oferecer recursos server side nativos com menos boilerplate:

- `Route Handlers` para criar proxy de API no servidor;
- `Server Components` para buscar dados no servidor antes de renderizar;
- Suporte direto a variáveis de ambiente server-side;
- Melhor separação entre código client e server.

### Por que não Vite neste cenário?

O Vite é excelente para SPA, porém para SSR completo com autenticação server side seria necessário adicionar e configurar mais infraestrutura manualmente (Node server + regras de proxy + boundaries de segurança), aumentando complexidade para o escopo do desafio.

---

## Estrutura de arquivos

```txt
desafio-4/src/
├── app/
│   ├── api/
│   │   ├── acme/[...path]/route.ts      # Proxy server-side para API externa
│   │   └── mock/[...path]/route.ts      # Mock local para desenvolvimento
│   ├── leads/
│   │   ├── page.tsx                     # Server Component com bootstrap de dados
│   │   └── _components/
│   │       └── LeadsForm.tsx            # Formulário client-side com ShadCN
│   └── page.tsx                         # Link para /leads
└── lib/
    └── server/
        ├── token-manager.ts             # Cache/renovação de token
        └── acme-client.ts               # Cliente autenticado
```

---

## Decisões de implementação

## 1. Credenciais protegidas no servidor

A autenticação foi implementada em `src/lib/server/*` com `import "server-only"` para garantir que esse código não seja importado no client.

Além disso, as variáveis sensíveis não usam `NEXT_PUBLIC_`, portanto não são expostas ao browser.

---

## 2. Gerenciamento de token com cache em memória

No `token-manager.ts`, o token JWT fica cacheado em memória enquanto válido:

- `cache.token`: token atual;
- `cache.expiresAt`: timestamp de expiração;
- margem de segurança de 60 segundos para evitar uso de token “quase expirado”.

Isso reduz chamadas desnecessárias no endpoint de autenticação.

---

## 3. Controle de concorrência com `inFlight`

Foi adicionado `inFlight: Promise<string> | null` para deduplicar autenticações simultâneas.

### Problema que resolve

Sem o `inFlight`, requisições concorrentes com token expirado fariam várias chamadas ao `/auth` ao mesmo tempo.

### Como funciona

- Primeira requisição cria `inFlight = fetchNewToken()`;
- Requisições seguintes reutilizam a mesma Promise;
- No `finally`, `inFlight` volta para `null`.

Resultado: **N requisições concorrentes -> 1 chamada de autenticação**.

---

## 4. Cliente HTTP centralizado + retry em 401

O `acme-client.ts` centraliza:

- Injeção de `Authorization: Bearer <token>`;
- Serialização de body;
- Tratamento de erro;
- Retry único quando recebe `401` (forçando refresh de token).

Isso evita duplicação de lógica e deixa o consumo dos endpoints mais simples.

---

## 5. Proxy server-side com Route Handler

`/api/acme/[...path]` atua como BFF/proxy:

- Browser chama `/api/acme/*`;
- Servidor chama API externa autenticada;
- Token e credenciais nunca chegam ao navegador.

Quando a dependência externa falha, retornamos `502` com mensagem `"Upstream error"` para indicar falha no serviço upstream, não no frontend.

---

## 6. Otimização de performance para múltiplos endpoints

No `app/leads/page.tsx` foi usado `Promise.all` para carregar catálogos em paralelo:

- `/segments`
- `/regions`
- `/products`

Isso reduz tempo total de carregamento (paralelo em vez de sequencial).

---

## 7. Implementação do frontend do formulário

O formulário foi implementado em `LeadsForm.tsx` (Client Component), com:

- Componentes UI do ShadCN (`Card`, `Input`, `Select`, `Button`, `Alert`, `Spinner`);
- Estado controlado;
- Feedback de envio (`Enviando...`, sucesso e erro);
- Submit para `/api/acme/leads`.

---

## Ambiente de desenvolvimento (mock local)

Como o endpoint `https://api.acme.com/auth` é ilustrativo e não existe, foi criado um mock local:

- `src/app/api/mock/[...path]/route.ts`

Esse mock simula:

- `POST /auth`;
- `GET /segments`, `/regions`, `/products`;
- `POST /leads`.

### `.env.local` utilizado

```env
SHIPAY_AUTH_URL=http://localhost:3000/api/mock/auth
SHIPAY_API_BASE_URL=http://localhost:3000/api/mock
SHIPAY_ACCESS_KEY=local_access_key
SHIPAY_SECRET_KEY=local_secret_key
```

---

## Trade-offs

### Cache interno em memória (escolha atual)

#### Prós

- Mais simples;
- Rápido;
- Sem dependências externas;
- Ideal para escopo de desafio.

#### Contras

- Não compartilhado entre múltiplas instâncias;
- Escala horizontalmente, ou seja, cada instância mantém seu próprio cache;
- Pode aumentar chamadas ao `/auth` em produção distribuída.

### Redis (evolução para produção em escala)

Redis é mais escalável para multi-instância, pois compartilha token entre nós da aplicação.  
Para o desafio atual, não foi adotado para evitar complexidade de infraestrutura desnecessário.

---

## Como esta implementação resolve o desafio

- Implementa autenticação OAuth JWT server-side com segurança;
- Evita expor credenciais no browser;
- Reutiliza token com cache e renovação controlada;
- Suporta múltiplos endpoints com melhor performance (`Promise.all`);
- Entrega frontend funcional do formulário de leads;
- Funciona localmente com mock, mesmo sem API pública real.
