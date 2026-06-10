# Jornada Florescer CRM API

Versao limpa do backend para `Cakto Quiz -> Notion -> WhatsApp`, preparada para publicar na `Vercel`.

## Estrutura que deve existir na raiz do GitHub

- `api/`
- `config/`
- `examples/`
- `lib/`
- `services/`
- `utils/`
- `.env.example`
- `package.json`
- `README.md`
- `vercel.json`

## Rotas publicadas

- `/api`
- `/api/health`
- `/api/webhook/cakto`

Rotas amigaveis:

- `/health`
- `/webhook/cakto`

## Variaveis de ambiente

```env
PORT=3000
NOTION_TOKEN=
NOTION_DATABASE_ID=
LINK_DO_GRUPO=
WEBHOOK_SECRET=
```

## Campos esperados no Notion

- `Nome`
- `Email`
- `WhatsApp`
- `Resultado do Quiz`
- `Fase da Jornada`
- `Pontuacao`
- `Origem`
- `Status`
- `Data de Entrada`
- `Link WhatsApp`
- `Observacoes`
- `Respostas do Quiz`

Se algum nome estiver diferente, ajuste em `config/notionFields.js`.

## Como a Cakto deve enviar

URL do webhook:

- `https://seu-projeto.vercel.app/webhook/cakto`

Token:

- o mesmo valor de `WEBHOOK_SECRET`

O projeto aceita:

- `Authorization: Bearer SEU_WEBHOOK_SECRET`
- `x-webhook-secret: SEU_WEBHOOK_SECRET`
- `?secret=SEU_WEBHOOK_SECRET`

## Resultado esperado no sistema

Ao receber o lead, a API:

- valida o segredo
- identifica o resultado do quiz
- normaliza telefone e email
- cria ou atualiza a pessoa no Notion
- gera o link `wa.me`
- devolve JSON com status e link final

## Testes depois do deploy

Teste nesta ordem:

1. `https://seu-projeto.vercel.app/api`
2. `https://seu-projeto.vercel.app/api/health`
3. `https://seu-projeto.vercel.app/health`

Se esses links responderem, a integracao esta viva.

## O que subir no GitHub

Suba exatamente o conteudo desta pasta, sem colocar tudo dentro de outra subpasta.

O `package.json` e o `vercel.json` precisam aparecer na primeira tela do repositório.
