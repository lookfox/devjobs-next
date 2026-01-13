# DevJobs – Next.js

https://devjobs-next.vercel.app/

Mini projeto desenvolvido em **Next.js (App Router)** para listagem de vagas
front-end e visualização de detalhes por rota dinâmica.

## 🚀 Stack
- Next.js 14 (App Router)
- React
- TypeScript
- Tailwind CSS

## ✨ Funcionalidades
- Página inicial com apresentação do projeto
- Listagem de vagas (`/jobs`)
- Página de detalhes com rota dinâmica (`/jobs/[id]`)
- Server Components
- Metadata dinâmica por página (SEO básico)
- Layout responsivo

## 📂 Estrutura (App Router)

app/
├─ page.tsx
├─ jobs/
│ ├─ page.tsx
│ └─ [id]/
│ └─ page.tsx
└─ layout.tsx

## ▶️ Rodar o projeto localmente
```bash
npm install
npm run dev

📌 Objetivo

Projeto criado para estudo prático de Next.js, explorando rotas dinâmicas,
renderização no servidor e boas práticas para aplicações modernas.


Salve o arquivo.


> “Organizei o projeto usando App Router e documentei no README destacando
estrutura, rotas dinâmicas e foco em SEO.”
