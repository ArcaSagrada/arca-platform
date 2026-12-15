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
- Símbolo (Arca da Aliança com os querubins): `assets/brand/arca-simbolo.svg`, gerado por `node scripts/gerar-arca.mjs`.
- Emblema circular dourado (logotipo principal): `assets/brand/emblema.svg` e `emblema.png`, montados pelo script
  a partir do símbolo; os textos em arco ficam em `scripts/gerar-icones.mjs`.
- Depois de alterar o símbolo ou o emblema, rode `node scripts/gerar-icones.mjs` para gerar o emblema, o ícone com fundo
  (`logo.svg`), os ícones do PWA e do app e `apps/web/src/lib/arca-svg.ts` (usado na página e na imagem de compartilhamento).

## PWA

- Manifesto: `apps/web/src/app/manifest.ts`
- Service worker: `apps/web/public/sw.js` (registrado só em produção). Ao mudar a estratégia
  de cache, aumente a constante `VERSAO`.
- A instalação exige HTTPS (qualquer hospedagem como Vercel já fornece).

## App (Expo)

- Testar no celular: `npm run dev:mobile` e leia o QR code com o Expo Go.
- Builds para as lojas: `npx eas-cli@latest build` dentro de `apps/mobile`.
- Identificadores: `br.com.arcasagrada.app` (em `apps/mobile/app.json`), ajuste se necessário.

## Página "Em construção"

Enquanto o conteúdo real não está pronto, a página inicial (`apps/web/src/app/page.tsx`)
mostra "Em construção" e o site completo fica em **/previa** (oculto do Google).

Para lançar o site completo:
1. Mova `apps/web/src/app/(site)/previa/page.tsx` para `apps/web/src/app/(site)/page.tsx`
   e remova dele o bloco `robots: { index: false ... }`.
2. Apague `apps/web/src/app/page.tsx`.
3. Em `apps/web/src/components/navegacao.ts`, troque `INICIO` para `"/"`.
