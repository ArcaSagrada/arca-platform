# Arca Platform

Plataforma digital da **Igreja Arca Sagrada**: site, PWA e app, organizada como monorepo.

```
arca-platform/
├── apps/
│   ├── web/        → Site em Next.js 16 (também é o PWA instalável)
│   └── mobile/     → App iOS/Android em Expo (React Native)
├── packages/
│   └── shared/     → Conteúdo, tipos, cores e utilitários usados por web e mobile
├── assets/brand/   → Logo original (SVG)
└── scripts/        → Utilitários (ex.: geração de ícones)
```

## Requisitos

- Node.js 20+ e npm 10+

## Comandos

```bash
npm install            # instala tudo (workspaces)
npm run dev:web        # site em http://localhost:3000
npm run dev:mobile     # app (abra no celular com o Expo Go)
npm run build          # build de produção
npm run lint
npm run typecheck
```

## Onde editar o conteúdo

Todos os textos (endereço, horários de culto, ministérios, eventos, PIX, redes sociais)
ficam em [`packages/shared/src/content.ts`](packages/shared/src/content.ts).
Uma alteração ali atualiza o site e o app ao mesmo tempo.
Os valores marcados com `TODO` são provisórios.

## Identidade visual

- Cores: [`packages/shared/src/theme.ts`](packages/shared/src/theme.ts) (espelhadas em `apps/web/src/app/globals.css`).
- Logo: `assets/brand/logo.svg`. Depois de alterar, rode `node scripts/gerar-icones.mjs`
  para gerar os ícones do PWA e do app.

## PWA

- Manifesto: `apps/web/src/app/manifest.ts`
- Service worker: `apps/web/public/sw.js` (registrado só em produção). Ao mudar a estratégia
  de cache, aumente a constante `VERSAO`.
- A instalação exige HTTPS (qualquer hospedagem como Vercel já fornece).

## App (Expo)

- Testar no celular: `npm run dev:mobile` e leia o QR code com o Expo Go.
- Builds para as lojas: `npx eas-cli@latest build` dentro de `apps/mobile`.
- Identificadores: `br.com.arcasagrada.app` (em `apps/mobile/app.json`), ajuste se necessário.
