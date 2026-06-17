import type { TreeNode } from "./FileTree";

export const frontendTree: TreeNode = {
  name: "portfolio/",
  type: "folder",
  description: "Next.js 16 frontend. Server Components by default — JavaScript only goes to the browser when interactivity or browser APIs are needed.",
  tag: "Next.js 16",
  children: [
    {
      name: "src/",
      type: "folder",
      description: "All application source code lives here.",
      children: [
        {
          name: "app/",
          type: "folder",
          description: "Next.js App Router. Every file maps to a route. Layouts wrap multiple pages.",
          children: [
            {
              name: "layout.tsx",
              type: "file",
              description: "Root layout: loads Inter font via next/font, sets page metadata (title, description, keywords), and wraps all pages with the dark background base styles.",
              tag: "Server Component",
            },
            {
              name: "page.tsx",
              type: "file",
              description: "Home page. Pure composition: imports and arranges all sections (Navbar, Hero, About, Experience, Skills, Education, Contact, Footer) with no business logic.",
              tag: "Server Component",
            },
            {
              name: "globals.css",
              type: "file",
              description: "Design tokens as CSS custom properties. Defines the full color palette using Tailwind v4's @theme directive. Single source of truth for colors, fonts, and base styles.",
              tag: "CSS",
            },
            {
              name: "architecture/",
              type: "folder",
              description: "Nested route for the architecture showcase page (/architecture).",
              children: [
                {
                  name: "page.tsx",
                  type: "file",
                  description: "This page. Shows the project's internal structure, interactive file trees, architecture diagram, SOLID principles, and v2.0 roadmap.",
                  tag: "Server Component",
                },
              ],
            },
          ],
        },
        {
          name: "components/",
          type: "folder",
          description: "UI components split by responsibility. Server Components fetch data; Client Components handle interactivity and animations.",
          children: [
            {
              name: "Navbar.tsx",
              type: "file",
              description: "Fixed navigation bar. Uses useEffect to listen for scroll events and toggle a frosted-glass background. Needs 'use client' for browser APIs.",
              tag: "Client Component",
            },
            {
              name: "Hero.tsx",
              type: "file",
              description: "Landing section. Staggered Framer Motion entrance: name fades in first, then role, description, CTAs. An animated vertical line pulses as a scroll indicator.",
              tag: "Client Component",
            },
            {
              name: "About.tsx",
              type: "file",
              description: "Professional summary with 4 stat cards. Each card animates into view independently using whileInView with staggered delays.",
              tag: "Client Component",
            },
            {
              name: "Experience.tsx",
              type: "file",
              description: "Server Component: calls getExperiences() on the server at request time. No fetch JavaScript is sent to the browser. Passes data as props to ExperienceList.",
              tag: "Server Component",
            },
            {
              name: "ExperienceList.tsx",
              type: "file",
              description: "Receives typed ExperienceItem[] as props and renders animated job cards. Each card uses whileHover for a subtle lift effect and whileInView for entrance.",
              tag: "Client Component",
            },
            {
              name: "Skills.tsx",
              type: "file",
              description: "Server Component: calls getSkills() on the server. Passes SkillCategory[] to SkillsGrid as props. Zero client-side fetch overhead.",
              tag: "Server Component",
            },
            {
              name: "SkillsGrid.tsx",
              type: "file",
              description: "Renders skill category cards with staggered viewport-triggered animations. Each card delay is calculated from its index (i * 0.07s).",
              tag: "Client Component",
            },
            {
              name: "Education.tsx",
              type: "file",
              description: "Academic history. Cards slide in from the left using whileInView. 'In progress' badge on UADE entry.",
              tag: "Client Component",
            },
            {
              name: "Contact.tsx",
              type: "file",
              description: "Email, LinkedIn, and GitHub cards. whileHover lifts each card 3px. Green border appears on hover. SVG icons (no emoji) for consistent rendering.",
              tag: "Client Component",
            },
            {
              name: "Footer.tsx",
              type: "file",
              description: "Minimal footer with copyright year. suppressHydrationWarning prevents React hydration mismatch from server/client date rendering difference.",
              tag: "Server Component",
            },
            {
              name: "architecture/",
              type: "folder",
              description: "Components exclusive to the /architecture page.",
              children: [
                {
                  name: "FileTree.tsx",
                  type: "file",
                  description: "Recursive tree renderer with expand/collapse. Hovering any node shows its description in a side panel using AnimatePresence for smooth transitions.",
                  tag: "Client Component",
                },
                {
                  name: "ConnectionDiagram.tsx",
                  type: "file",
                  description: "Animated SVG-based architecture diagram. Shows the current Next.js → NestJS data flow with moving dots on the arrows, plus the v2.0 DB roadmap.",
                  tag: "Client Component",
                },
                {
                  name: "SolidSection.tsx",
                  type: "file",
                  description: "Cards for each SOLID principle with real code evidence from this project, plus the Clean Architecture layer breakdown.",
                  tag: "Client Component",
                },
                {
                  name: "treeData.ts",
                  type: "file",
                  description: "Static data file defining the TreeNode structure for both frontend and backend trees. Separated from the component to keep the renderer logic clean.",
                  tag: "Utility",
                },
              ],
            },
          ],
        },
        {
          name: "lib/",
          type: "folder",
          description: "Shared utilities and API clients. Keeps fetch logic completely decoupled from UI components.",
          children: [
            {
              name: "api/",
              type: "folder",
              description: "API communication layer. Components never call fetch directly — they import from here. Makes testing and URL changes trivial.",
              children: [
                {
                  name: "client.ts",
                  type: "file",
                  description: "apiFetch<T>(): reads API_URL at call time (not module load time) — essential for Jest tests to override env vars. Throws ApiError with status code on non-2xx responses.",
                  tag: "Utility",
                },
                {
                  name: "experience.ts",
                  type: "file",
                  description: "getExperiences(): wraps apiFetch with the /api/experience path and Next.js ISR options (revalidate: 3600). Returns typed ExperienceItem[].",
                  tag: "API Client",
                },
                {
                  name: "skills.ts",
                  type: "file",
                  description: "getSkills(): wraps apiFetch with the /api/skills path and ISR revalidation. Returns typed SkillCategory[].",
                  tag: "API Client",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "__tests__/",
      type: "folder",
      description: "Unit tests mirroring the src/ structure. Jest + ts-jest, Node environment, global.fetch mocked per test.",
      children: [
        {
          name: "lib/api/",
          type: "folder",
          description: "Tests for the API layer — the only layer tested at the unit level since it contains the integration logic.",
          children: [
            {
              name: "client.test.ts",
              type: "file",
              description: "3 tests: (1) ok response returns parsed JSON, (2) non-ok response throws ApiError with correct status, (3) network errors are rethrown as-is.",
              tag: "Test",
            },
            {
              name: "experience.test.ts",
              type: "file",
              description: "2 tests: verifies correct URL construction and fetch options, verifies ApiError propagation on server error.",
              tag: "Test",
            },
            {
              name: "skills.test.ts",
              type: "file",
              description: "2 tests: same pattern as experience.test.ts for the /api/skills endpoint.",
              tag: "Test",
            },
          ],
        },
      ],
    },
  ],
};

export const backendTree: TreeNode = {
  name: "portfolio-back/",
  type: "folder",
  description: "NestJS backend following Clean Architecture. Each feature (experience, skills) is a self-contained module with four independent layers.",
  tag: "NestJS",
  children: [
    {
      name: "src/",
      type: "folder",
      description: "All source code. Feature modules are sibling folders — no cross-module imports between features.",
      children: [
        {
          name: "experience/",
          type: "folder",
          description: "Self-contained feature module. Has its own domain, application, infrastructure, and presentation layers.",
          children: [
            {
              name: "domain/",
              type: "folder",
              description: "Core business layer. Zero framework dependencies — no NestJS imports, no TypeORM, no HTTP. Would look identical in Express or Fastify.",
              children: [
                {
                  name: "entities/",
                  type: "folder",
                  description: "Business objects defined as pure TypeScript classes.",
                  children: [
                    {
                      name: "experience.entity.ts",
                      type: "file",
                      description: "Experience class with readonly properties: id, role, company, period, country, format, highlights[], stack[], current. Immutable by constructor design — no setters.",
                      tag: "Entity",
                    },
                  ],
                },
                {
                  name: "repositories/",
                  type: "folder",
                  description: "Repository interfaces (ports). Define the data contract without specifying how it's fulfilled.",
                  children: [
                    {
                      name: "experience.repository.ts",
                      type: "file",
                      description: "ExperienceRepository interface with findAll(): Promise<Experience[]>. Exports EXPERIENCE_REPOSITORY Symbol as the DI injection token — avoids string token typos and collisions.",
                      tag: "Interface",
                    },
                  ],
                },
              ],
            },
            {
              name: "application/",
              type: "folder",
              description: "Use case layer. Orchestrates domain objects. Never imports from infrastructure. Could run without NestJS.",
              children: [
                {
                  name: "use-cases/",
                  type: "folder",
                  description: "One class per business operation. Single public method: execute().",
                  children: [
                    {
                      name: "get-experiences.use-case.ts",
                      type: "file",
                      description: "GetExperiencesUseCase: injects ExperienceRepository via @Inject(EXPERIENCE_REPOSITORY). Calls findAll() and returns the result. No HTTP, no DTO mapping, no DB — pure orchestration.",
                      tag: "Use Case",
                    },
                  ],
                },
              ],
            },
            {
              name: "infrastructure/",
              type: "folder",
              description: "Adapters layer. Implements domain interfaces with concrete technologies. This is the only layer that changes when adding a database.",
              children: [
                {
                  name: "repositories/",
                  type: "folder",
                  description: "Concrete implementations of the repository interfaces.",
                  children: [
                    {
                      name: "in-memory-experience.repository.ts",
                      type: "file",
                      description: "InMemoryExperienceRepository: implements ExperienceRepository, stores Experience entities in a private readonly array. To switch to PostgreSQL, create TypeOrmExperienceRepository here and change one line in the module.",
                      tag: "Repository",
                    },
                  ],
                },
              ],
            },
            {
              name: "presentation/",
              type: "folder",
              description: "HTTP layer. Handles the translation between HTTP requests and the application layer. No business logic here.",
              children: [
                {
                  name: "controllers/",
                  type: "folder",
                  description: "NestJS controllers. One method per endpoint.",
                  children: [
                    {
                      name: "experience.controller.ts",
                      type: "file",
                      description: "ExperienceController: @Get() on /api/experience. Calls use case, maps each entity via ExperienceResponseDto.fromEntity(), returns the array. Zero business logic.",
                      tag: "Controller",
                    },
                  ],
                },
                {
                  name: "dto/",
                  type: "folder",
                  description: "Data Transfer Objects. Define the API contract. Decouple the internal entity shape from the public response shape.",
                  children: [
                    {
                      name: "experience-response.dto.ts",
                      type: "file",
                      description: "ExperienceResponseDto with a static fromEntity() factory method. Ensures consistent entity-to-response mapping across the codebase. Adding/removing fields requires changing only this file.",
                      tag: "DTO",
                    },
                  ],
                },
              ],
            },
            {
              name: "experience.module.ts",
              type: "file",
              description: "NestJS DI wiring. Provides: { provide: EXPERIENCE_REPOSITORY, useClass: InMemoryExperienceRepository }. To add a database: change useClass here only. Declares ExperienceController and GetExperiencesUseCase.",
              tag: "Module",
            },
          ],
        },
        {
          name: "skills/",
          type: "folder",
          description: "Mirror of experience/ module. Same four-layer Clean Architecture for skill category data. Fully independent — changes to experience/ never affect skills/ and vice versa.",
          children: [
            {
              name: "domain/",
              type: "folder",
              description: "SkillCategory entity (id, label, skills[]) + SkillsRepository interface with SKILLS_REPOSITORY Symbol token.",
              children: [],
            },
            {
              name: "application/",
              type: "folder",
              description: "GetSkillsUseCase: injects SkillsRepository, calls findAll(), returns SkillCategory[].",
              children: [],
            },
            {
              name: "infrastructure/",
              type: "folder",
              description: "InMemorySkillsRepository: 6 SkillCategory instances covering Frontend, Backend, Data & AI, Databases, Testing, and PM & Process.",
              children: [],
            },
            {
              name: "presentation/",
              type: "folder",
              description: "SkillsController (GET /api/skills) + SkillCategoryResponseDto with fromEntity() factory.",
              children: [],
            },
            {
              name: "skills.module.ts",
              type: "file",
              description: "Wires SKILLS_REPOSITORY → InMemorySkillsRepository. Identical pattern to experience.module.ts — swap useClass to change data source.",
              tag: "Module",
            },
          ],
        },
        {
          name: "app.module.ts",
          type: "file",
          description: "Root module. Imports ExperienceModule and SkillsModule. No business logic — pure composition root. Removing AppController and AppService from the scaffold keeps it focused.",
          tag: "Module",
        },
        {
          name: "main.ts",
          type: "file",
          description: "Bootstrap: NestFactory.create(), enableCors() whitelisting localhost:3000 and the production domain, setGlobalPrefix('api'), listen on port 3001.",
          tag: "Bootstrap",
        },
      ],
    },
  ],
};
