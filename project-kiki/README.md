# 🌱 Project Kiki

Dashboard de quests semanais para a jornada de designer de branding freelance.
React + Vite + Tailwind v4, com progresso salvo no navegador (localStorage).

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em http://localhost:5173. Tudo que você marcar fica salvo no navegador,
mesmo depois de fechar a aba.

## Subir na Vercel

1. Crie um repositório no GitHub e envie este projeto:

```bash
git init
git add .
git commit -m "Project Kiki v1"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/project-kiki.git
git push -u origin main
```

2. Em https://vercel.com, faça login com o GitHub, clique em **Add New → Project**
   e importe o repositório. A Vercel detecta Vite sozinha; só clicar em **Deploy**.
3. Pronto: cada `git push` na branch `main` gera um deploy novo automaticamente.

## Onde os dados ficam

No localStorage do navegador, sob as chaves `project-kiki-v1:*`. Isso significa:

- Sobrevive a reload e a deploys novos.
- É por aparelho e por navegador: o celular não vê o que o notebook marcou.
- Para começar uma semana do zero, abra o DevTools → Application → Local Storage
  e apague as chaves `project-kiki-v1:*` (ou rode
  `Object.keys(localStorage).filter(k => k.startsWith("project-kiki-v1")).forEach(k => localStorage.removeItem(k))`
  no console).

## Editar as quests

Tudo que é conteúdo está no topo de `src/ProjectKiki.jsx`: os arrays `QUESTS`,
`JOURNAL` e `MILESTONES`, e o mapa `STAT_SOURCES` que diz quais quests alimentam
cada stat. Para a semana 2, edite ali; se mudar o número de tarefas de uma quest,
o app descarta o progresso salvo antigo automaticamente (a validação detecta que
o formato mudou) e começa limpo.
