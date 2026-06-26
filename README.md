# He-Man Site

Web-app de página única, 100% local/offline, criado com HTML, CSS e JavaScript.

## Como abrir

Abra o arquivo `index.html` no navegador.

## Como publicar na Vercel

Na Vercel, selecione a pasta `he-man-site` como Root Directory.

- Framework Preset: `Other`
- Build Command: `npm run build`
- Output Directory: `dist`

O arquivo `vercel.json` ja deixa essas opcoes configuradas para a Vercel.

## Como testar o build local

```bash
npm run build
npm start
```

Depois abra `http://localhost:3000`.

## Estrutura

- `index.html`: página única com hero, história, animações e galeria.
- `css/styles.css`: visual, responsividade, hovers e animações.
- `js/app.js`: filtros da galeria e som sintetizado nos cliques.
- `public/img`: artes SVG locais e imagens baixadas dos personagens.
- `public/gif`: GIFs locais usados nos cards animados.
