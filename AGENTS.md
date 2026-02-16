# AGENTS.md

## Build/Test Commands
- **Build**: `npm run build` - Production build with type checking disabled
- **Dev**: `npm run dev` - Development server on http://localhost:3000
- **Type Check**: `npm run check-types` - TypeScript type checking (use for validation)
- **Lint**: `npm run lint` - ESLint with Next.js config
- **Format**: `npm run format` - Auto-fix linting + Prettier formatting
- **Test**: `npm run test` - Jest unit tests (no existing test files found)
- **E2E**: `npm run e2e` or `npm run e2e:headless` - Cypress end-to-end tests
- **Clean**: `npm run clean` - Remove build artifacts

## Architecture
- **Framework**: Next.js 13+ with App Router, TypeScript, Tailwind CSS
- **Database**: SQLite with Drizzle ORM (`npm run db:studio` for GUI)
- **Auth**: Clerk authentication system
- **State**: Redux Toolkit with React-Redux
- **Components**: Located in `src/components/` and `src/shared/`
- **APIs**: Axios services in `src/axios/services/`
- **Styling**: Tailwind CSS with clsx utility, Framer Motion animations

## Code Style Guidelines
- **Imports**: Use `@/` prefix for absolute imports, auto-sorted with simple-import-sort
- **Types**: Strict TypeScript with `import type` for type-only imports
- **Formatting**: Prettier with single quotes, auto line endings
- **Components**: Functional components, no default props required
- **Naming**: PascalCase for components, camelCase for functions/variables
- **Files**: `.tsx` for components, organize in feature folders
- **Error Handling**: Zod for validation, proper TypeScript error types
- **Testing**: Jest + Testing Library (when tests are added)
