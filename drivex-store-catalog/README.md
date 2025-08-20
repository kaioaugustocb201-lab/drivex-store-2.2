# DriveX — Loja de Peças Automotivas (Vite + React)

Projeto pronto para deploy na **Vercel** (upload direto do ZIP).

## Rodar localmente
```bash
npm install
npm run dev
```

## Deploy na Vercel (upload do ZIP)
1. Acesse https://vercel.com/dashboard → **Add New Project** → **Upload**.
2. Faça upload deste ZIP.
3. A Vercel vai instalar dependências e executar `npm run build`. O resultado sai em `dist`.
4. Pronto! O site estará online.

### Personalização
- Altere o número do WhatsApp no arquivo:
  - `/src/components/ProductCard.jsx`
  - `/src/pages/Home.jsx`
  - `/src/App.jsx` (botão flutuante)
- Edite os produtos em `/src/pages/Catalog.jsx`.
- Título/descrição: `index.html`.
