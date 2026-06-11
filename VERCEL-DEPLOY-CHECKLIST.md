# Vercel Deploy Checklist

## O que deve estar na raiz do repositorio

- `api/`
- `config/`
- `examples/`
- `lib/`
- `services/`
- `utils/`
- `package.json`
- `vercel.json`
- `README.md`
- `.env.example`

## Configuracao na Vercel

- `Root Directory`: vazio
- `Framework Preset`: `Other`
- `Build Command`: vazio
- `Output Directory`: vazio
- `Install Command`: automatico ou `npm install`

## Variaveis de ambiente

Importe:

- `vercel.env`

Ou preencha manualmente:

- `NOTION_TOKEN`
- `NOTION_DATABASE_ID`
- `LINK_DO_GRUPO`
- `WEBHOOK_SECRET`
- `PORT=3000`

## Rotas para testar

1. `/api`
2. `/api/health`
3. `/webhook/cakto`

## URL final da Cakto

- `https://SEU-PROJETO.vercel.app/webhook/cakto`

## Token da Cakto

- usar o mesmo valor de `WEBHOOK_SECRET`
