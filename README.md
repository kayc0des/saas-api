<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logo/light-logo-with-icon.svg">
    <img src="public/logo/dark-logo-with-icon.svg" alt="SaaS.Api" height="48">
  </picture>
</h1>

### Sarcasm as a Service

**Enterprise-grade sarcasm, delivered on demand.**

*Because every problem deserves a sarcastic response.*

<br />

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
![Status](https://img.shields.io/badge/status-in%20development-orange?style=for-the-badge)
![Node](https://img.shields.io/badge/node-%3E%3D20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Configuration](#%EF%B8%8F-configuration)
- [Adding UI Components](#-adding-ui-components)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Overview

**SaaS.Api** is Sarcasm as a Service: enterprise-grade sarcasm, delivered on demand.
This repository holds the application, built on Next.js with a type-safe React toolchain.

## 🧰 Tech Stack

| | Technology | Purpose |
|:-:|---|---|
| <img src="https://cdn.simpleicons.org/nextdotjs/000000" width="24" alt="Next.js" /> | [Next.js 16](https://nextjs.org) | Full-stack React framework (App Router, Turbopack) |
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="24" alt="React" /> | [React 19](https://react.dev) | UI library |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="24" alt="TypeScript" /> | [TypeScript 5](https://www.typescriptlang.org) | Static typing |
| <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" width="24" alt="Tailwind CSS" /> | [Tailwind CSS 4](https://tailwindcss.com) | Utility-first styling |
| <img src="https://cdn.simpleicons.org/shadcnui/000000" width="24" alt="shadcn/ui" /> | [shadcn/ui](https://ui.shadcn.com) | Accessible, composable components |
| <img src="https://cdn.simpleicons.org/lucide/F56565" width="24" alt="Lucide" /> | [Lucide](https://lucide.dev) | Icon set |
| <img src="https://cdn.simpleicons.org/eslint/4B32C3" width="24" alt="ESLint" /> | [ESLint 10](https://eslint.org) | Linting |
| <img src="https://cdn.simpleicons.org/nodedotjs/339933" width="24" alt="Node.js" /> | [Node.js](https://nodejs.org) | Runtime |

**Typography:** Gilmer for body text and Tomato Grotesk for headings, both loaded locally with `next/font` from `src/app/fonts/`.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 20 or later
- npm (ships with Node.js)

### Installation

```bash
git clone <repository-url>
cd saas-api
npm install
```

### Run locally

```bash
npm run dev
```

The app is served at <http://localhost:5173>.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js dev server with hot reload |
| `npm run build` | Create an optimised production build in `.next/` |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint the codebase with ESLint |

## 🗂 Project Structure

```text
saas-api/
├── public/
│   └── logo/               # Logo and favicon SVGs (light and dark)
├── src/
│   ├── app/
│   │   ├── fonts/          # Tomato Grotesk font files
│   │   ├── layout.tsx      # Root layout and font setup
│   │   ├── page.tsx        # Home page
│   │   └── globals.css     # Tailwind and theme tokens
│   ├── components/ui/      # shadcn/ui components
│   └── lib/                # Shared utilities
├── components.json         # shadcn/ui configuration
├── next.config.ts          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
└── eslint.config.mjs       # ESLint configuration
```

## ⚙️ Configuration

- **Path alias:** `@/*` maps to `./src/*`, so you can write `import { Button } from "@/components/ui/button"`. It is set in the `paths` option of `tsconfig.json`.
- **Theme:** design tokens live in `src/app/globals.css`. Body text uses `--font-sans` (Gilmer) and headings use `--font-heading` (Tomato Grotesk); both fonts are loaded in `src/app/layout.tsx`.

## 🧩 Adding UI Components

```bash
npx shadcn@latest add <component>
```

Components are copied into `src/components/ui/`, so you own and can edit them.

## 🤝 Contributing

1. Create a branch from `main`, for example `feat/your-feature`.
2. Make your changes and run `npm run lint` and `npm run build`.
3. Open a pull request with a clear description of the change.

## 📄 License

Released under the [MIT License](LICENSE). Copyright © 2026 Kingsley B. Boafo.

---

<div align="center">

*Built with Next.js, TypeScript and a healthy amount of sarcasm.*

</div>
