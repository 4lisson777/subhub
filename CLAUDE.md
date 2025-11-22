# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite project with Tailwind CSS v4 and shadcn/ui component architecture. The project uses the React Compiler for automatic optimization.

## Development Commands

- `npm run dev` - Start development server with HMR
- `npm run build` - Type-check with `tsc -b` and build for production
- `npm run lint` - Run ESLint on all files
- `npm run preview` - Preview production build locally

## Architecture

### Tech Stack
- **Build Tool**: Vite 7 with React plugin
- **Styling**: Tailwind CSS v4 (using `@tailwindcss/vite` plugin)
- **UI Components**: shadcn/ui pattern with Radix UI primitives
- **React**: v19 with React Compiler enabled (impacts dev/build performance)
- **TypeScript**: Strict mode enabled with comprehensive linting rules

### Project Structure
- `src/main.tsx` - Application entry point with StrictMode
- `src/App.tsx` - Root component
- `src/components/ui/` - Reusable UI components following shadcn/ui pattern
- `src/lib/utils.ts` - Utility functions (includes `cn()` for className merging)

### Import Aliases
The project uses `@/` as an alias for `./src/`:
- Configured in `vite.config.ts` (resolve.alias)
- Configured in `tsconfig.json` (compilerOptions.paths)
- Example: `import { cn } from "@/lib/utils"`

### UI Component Pattern
Components follow the shadcn/ui architecture:
- Use `class-variance-authority` (cva) for variant-based styling
- Use `clsx` and `tailwind-merge` (via `cn()` utility) for className composition
- Support polymorphism via Radix UI's `Slot` component (`asChild` prop)
- TypeScript props extend base HTML element props with variant options

### React Compiler
The React Compiler is enabled via `babel-plugin-react-compiler`. This automatically optimizes React components but impacts build/dev performance. See https://react.dev/learn/react-compiler for details.

### ESLint Configuration
Uses flat config format with:
- TypeScript ESLint recommended rules
- React Hooks rules (flat config)
- React Refresh plugin for Vite
- Ignores `dist/` directory

For production apps, consider enabling type-aware linting by switching to `tseslint.configs.recommendedTypeChecked` and configuring `parserOptions.project`.

## TypeScript Configuration

The project uses a multi-config setup:
- `tsconfig.json` - Root config with path mappings
- `tsconfig.app.json` - App code config (strict mode, React JSX transform)
- `tsconfig.node.json` - Node/build config (for vite.config.ts)

TypeScript is configured with strict mode and comprehensive linting options including `noUnusedLocals`, `noUnusedParameters`, and `erasableSyntaxOnly`.

## Rules
 - It should always use the default shadcn/ui components and theme.
 - It should always use the shadcn/ui CLI to install new components.
 ```bash
 npx shadcn@latest add <component>
 ```

## Task Master AI Instructions
**Import Task Master's development workflow commands and guidelines, treat as if import is in the main CLAUDE.md file.**
@./.taskmaster/CLAUDE.md

