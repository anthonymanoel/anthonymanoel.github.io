# Anthony Manoel — Portfolio

Portfólio construído em **React + TypeScript + Vite + Three.js**, seguindo o layout do Figma (Dark & Light mode) com scroll estático impulsionado via Three.js.

## Recursos
- **Scroll estático + Three.js**: viewport travada (`overflow: hidden`) com movimentação suavizada por damping (`THREE.MathUtils.damp`) e cena WebGL 3D sincronizada com a câmera.
- **Dark / Light Mode**: alternância pelo ícone de sol/lua no topo.
- **Stacks**: seção no formato de 2 colunas exibindo as stacks técnicas.
- **Featured Projects & Experiences**: cards com as imagens originais do Figma, link para GitHub e página dedicada (`/project/:slug`) para detalhamento de cada projeto/experiência.
- **CV**: servido diretamente em `/AnthonyManoel.pdf` (botão `Resume` na Navbar e no rodapé).

## Onde editar projetos e textos
- Dados principais, stacks e textos detalhados das páginas `/project/:slug`: `src/data/portfolio.ts`
- Arquivo do CV: `public/AnthonyManoel.pdf`

## Comandos
```bash
# Desenvolvimento local
npm run dev

# Build de produção
npm run build

# Subir container Docker (porta 3000)
docker compose up -d --build
```
