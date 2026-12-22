# Site pessoal — Thiago Akira

Meu portfólio em página única: quem sou, projetos que construí, experiência e contato.

![Prévia do site](src/app/opengraph-image.jpg)

## Destaques

- Modo claro e escuro: segue o sistema por padrão, guarda a escolha do visitante e aplica o tema antes da primeira pintura, sem flash.
- Animações desligadas para quem usa `prefers-reduced-motion`.
- Layout responsivo, com fotos e prints otimizados por `next/image`.

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router) e React 19
- TypeScript
- Tailwind CSS 4
- Geist Mono, via `next/font`

## Como rodar

Requer Node.js 20.9 ou superior.

```bash
git clone https://github.com/AkiraGitDev/site-pessoal.git
cd site-pessoal
npm install
npm run dev
```

O site abre em [http://localhost:3000](http://localhost:3000).

| Comando         | O que faz                      |
| --------------- | ------------------------------ |
| `npm run dev`   | Servidor de desenvolvimento    |
| `npm run build` | Build de produção              |
| `npm run start` | Serve o build de produção      |
| `npm run lint`  | Verifica o código com o ESLint |

## Estrutura

```
src/
├── app/          # Layout, página, estilos globais e imagem de prévia
├── components/   # Seções da página, ícones e botão de tema
└── lib/          # Script que aplica o tema antes da pintura
public/           # Foto de perfil e prints dos projetos
```

## Contato

[LinkedIn](https://www.linkedin.com/in/akiradeveloper/) · [GitHub](https://github.com/AkiraGitDev)
