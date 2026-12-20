# Master Cottage — English Grammar (JSC, SSC, HSC)

A production-ready, mobile-first English Grammar learning & Board Question Bank web application tailored for **Bangladesh National Curriculum (NCTB)** students preparing for **JSC, SSC, and HSC** examinations.

- **Frontend Stack:** Svelte 5 (Runes) + TypeScript (Strict) + Vite + Tailwind CSS + CSS Design Tokens
- **Architecture:** Pure static SPA (no backend, no authentication) with lazy-loaded JSON curriculum & board question chunks
- **Core Features:** Interactive Grammar Lessons (rules, formulas, examples) + NCTB Board Questions Bank (filterable by Exam Level, Board, Year, and Grammar Topic with step-by-step explanations)

---

## Specification Index (Read in Order)

These Markdown files serve as the complete engineering blueprint to build the application from scratch with industry best practices:

| Order | Document                                                                                  | Purpose                                                                                                   |
| :---- | :---------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| 1     | [01-PRD-AND-CURRICULUM.md](docs/01-PRD-AND-CURRICULUM.md)                                 | Product scope, JSC/SSC/HSC personas, NCTB grammar topic map, CEFR tagging, and functional requirements    |
| 2     | [02-ARCHITECTURE-AND-CONVENTIONS.md](docs/02-ARCHITECTURE-AND-CONVENTIONS.md)             | Folder structure, strict naming conventions, Svelte 5 Runes state patterns, routing, and Vite config      |
| 3     | [03-UI-UX-DESIGN-SYSTEM.md](docs/03-UI-UX-DESIGN-SYSTEM.md)                               | Mobile-first UI/UX spec, CSS Design Tokens (light/dark), typography, navigation, and component blueprints |
| 4     | [04-DATA-SCHEMA-AND-JSON-SPEC.md](docs/04-DATA-SCHEMA-AND-JSON-SPEC.md)                   | TypeScript interfaces, JSON schemas for lessons & board questions, and build-time data validation         |
| 5     | [05-PERFORMANCE-TESTING-AND-DEPLOYMENT.md](docs/05-PERFORMANCE-TESTING-AND-DEPLOYMENT.md) | Code-splitting, Core Web Vitals budgets, Vitest + Playwright testing, and static hosting setup            |
| 6     | [06-AI-IMPLEMENTATION-PROMPT.md](docs/06-AI-IMPLEMENTATION-PROMPT.md)                     | Ready-to-use phased prompt & verification checklist for AI-driven full-app generation                     |

---

## How to Use This Blueprint

1. **Review & Customize Data:** Add or expand your JSON files under `src/data/` following [04-DATA-SCHEMA-AND-JSON-SPEC.md](docs/04-DATA-SCHEMA-AND-JSON-SPEC.md).
2. **Build via AI:** Point your AI coding assistant to [06-AI-IMPLEMENTATION-PROMPT.md](docs/06-AI-IMPLEMENTATION-PROMPT.md) and execute phase by phase.
3. **Verify Quality:** Run type-checking, JSON schema validation, unit tests, and production build checks as defined in [05-PERFORMANCE-TESTING-AND-DEPLOYMENT.md](docs/05-PERFORMANCE-TESTING-AND-DEPLOYMENT.md).
