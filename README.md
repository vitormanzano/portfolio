# Portfólio · Vitor Manzano

Site pessoal em Angular 22, publicado em https://vitormanzano.github.io/portfolio/ pelo workflow `.github/workflows/ci-cd.yaml` a cada push na `main`.

## Rodar localmente

```bash
cd src/frontend/vitormanzano-portfolio
npm ci
npm start        # http://localhost:4200
npm test
```

## Editar o conteúdo

Todos os textos, projetos, habilidades e links estão em
`src/frontend/vitormanzano-portfolio/src/app/data/portfolio.data.ts`.

- **Demo de um projeto:** preencha `demoUrl`. O botão "Ver demo" só aparece quando ele existe.
- **Screenshot ou GIF:** coloque o arquivo em `public/projects/` e preencha
  `media: { src: 'projects/arquivo.png', alt: '...' }`. Sem ele, o card mostra o diagrama de arquitetura.
- **Currículo:** substitua `public/docs/curriculo-vitor-manzano.pdf`.
