# AGENTS.md

## 1. Project Overview

This repository contains my personal developer portfolio.

### Technology Stack
- React 18
- Vite 5
- TypeScript
- Tailwind CSS 3
- Vitest
- React Testing Library
- ESLint
- Prettier

### Project Goal

Improve the existing portfolio to represent my professional experience, technical skills, and projects accurately.

The longer-term goal is to integrate a CMS so portfolio content can be managed without modifying application code.

**The existing UI is the foundation. Do not rebuild the portfolio from scratch.**

---

## 2. Developer Profile and Positioning

Target professional positioning:

**Frontend Developer | React.js | Next.js | TypeScript**

Professional focus:
- Frontend development
- Responsive web applications
- React and TypeScript
- Next.js application development
- UI engineering
- AI-powered product development

Prioritize relevant, verifiable professional work over generic claims.

---

## 3. Important Projects

These projects are candidates for portfolio presentation. Verify their implementation details before writing descriptions.

### QuoteMatey
AI-powered SaaS quoting assistant for tradies.

Known technologies:
- React / Next.js
- TypeScript
- Prisma
- PostgreSQL
- Firebase Authentication
- PayPal
- AI streaming
- Playwright
- Vitest

Important: The newer version is still in development. An older public version exists. Clearly distinguish them.

### VCAS
Voice Controlled Accessibility System prototype.

Known technologies:
- Python
- Speech Recognition
- OCR
- LLM
- Win32 API
- SQLite

Important:
- It is a Python TUI prototype.
- Do not describe it as a PyQt or GUI application.
- It was demonstrated to an academic evaluation panel.
- Do not claim validated real-world accessibility outcomes or user testing that did not happen.

### Kawasaki India E-Shop
Professional project contribution.

Known work:
- Interactive homepage hero slider.
- Progress indicator.
- YouTube video integration.

### Mundo Tibet
Professional project contribution.

Known work:
- Project setup.
- Strapi CMS setup.
- Initial CMS APIs.
- Landing page development.

Do not invent additional responsibilities or outcomes.

---

## 4. Non-Negotiable Development Principles

### Preserve Existing Design

- Keep the existing visual identity.
- Preserve current components and their responsibilities.
- Preserve styling, layout, and animations.
- Avoid unnecessary component rewrites.
- Do not introduce a new design system without approval.
- Make improvements incrementally.

### Content Accuracy

- Never invent metrics, achievements, responsibilities, or technologies.
- Do not exaggerate project maturity or business impact.
- Flag missing information for confirmation.
- Keep professional descriptions clear and technically accurate.
- Avoid generic marketing language.

### Code Quality

- Use TypeScript appropriately.
- Prefer reusable components where they provide genuine value.
- Keep content separate from presentation where practical.
- Follow existing project conventions.
- Avoid unnecessary dependencies.
- Preserve existing tests and build behavior.

---

## 5. CMS Integration Principles

The eventual objective is to make portfolio content manageable through a CMS.

Potential content entities:
- Profile
- About
- Experience
- Projects
- Skills
- Education
- Social links

Architecture principle:

**CMS data → existing application data layer → existing UI components**

The CMS should supply content, not dictate the visual design.

Do not:
- Implement a CMS without approval.
- Replace the existing UI.
- Introduce unnecessary backend infrastructure.
- Hardcode CMS credentials or secrets in frontend code.

CMS selection and architecture require a separate approved task.

---

## 6. Agent Workflow

Follow this workflow for every task.

### Step 1: Understand
- Inspect relevant files.
- Understand existing component structure.
- Identify dependencies and related functionality.
- Read existing project documentation before investigating from scratch.

### Step 2: Plan
- Explain the proposed changes.
- Identify files that may be affected.
- Highlight risks and assumptions.

### Step 3: Approval
- For significant changes, wait for approval before implementation.
- Never exceed the scope of the current task.

### Step 4: Implement
- Make focused, incremental changes.
- Preserve existing behavior.
- Avoid unrelated refactoring.

### Step 5: Verify
Run relevant checks when appropriate:
- TypeScript build.
- ESLint.
- Tests.
- Production build.

### Step 6: Report
Summarize:
- What changed.
- Files affected.
- Checks performed.
- Results.
- Remaining issues.
- Recommended next step.

### Step 7: Preserve Knowledge
- Update relevant documentation after completing a task.
- Record important discoveries and decisions.
- Maintain an accurate project progress record.
- Leave enough context for another AI agent to continue without repeating completed work.

---

## 7. Git and Safety

- Inspect the current Git status before making changes.
- Do not overwrite existing user changes.
- Do not reset, force-push, or delete branches.
- Do not commit or push unless explicitly requested.
- Never expose environment variables, tokens, or credentials.
- Keep changes scoped to the approved task.

---

## 8. Current Working Strategy

Work through the portfolio in phases:

1. Repository audit and content inventory.
2. Homepage and About improvements.
3. Experience section improvements.
4. Project content and case studies.
5. Contact and responsive checks.
6. CMS selection and schema design.
7. CMS integration.
8. Testing and deployment.

The current task and its status must be maintained in `docs/PROGRESS.md`, not hardcoded in these permanent instructions.

---

## 9. Persistent Project Knowledge and AI Handoff

The `/docs` directory is the persistent knowledge base for this project.

It exists so that different AI agents can continue working with the knowledge discovered by previous agents.

### Required Documentation Structure

Maintain the following files:

#### `docs/PROJECT_CONTEXT.md`
The main technical reference.

Include:
- Project overview.
- Confirmed technology stack.
- Application architecture.
- Important directories and file paths.
- Main pages and components.
- Data flow and dependencies.
- Relevant implementation details.

#### `docs/PORTFOLIO_AUDIT.md`
Repository audit findings.

Include:
- Section-by-section audit.
- Component and file references.
- Technical issues.
- Existing implementation findings.
- Keep / Update / Remove / Verify classifications.
- CMS readiness observations.

#### `docs/CONTENT_INVENTORY.md`
Portfolio content reference.

Include:
- Homepage content.
- About information.
- Experience entries.
- Project descriptions.
- Skills.
- Education.
- Contact and social links.
- Verified facts.
- Information requiring user confirmation.

#### `docs/DECISIONS.md`
Record important decisions.

For each decision, include:
- Date.
- Context.
- Decision.
- Reasoning.
- Alternatives considered, when relevant.
- Consequences or limitations.

Examples:
- CMS selection.
- Architecture decisions.
- Component reuse decisions.
- Design constraints.
- Content presentation decisions.

#### `docs/PROGRESS.md`
The current project handoff document.

Maintain:
- Current project phase.
- Current task.
- Completed tasks.
- Files changed.
- Pending tasks.
- Known issues.
- Blockers.
- Decisions awaiting approval.
- Exact recommended next task.

Keep this document concise and update it after every completed task.

### Mandatory Reading Before Every Task

Before starting a new task:

1. Read `AGENTS.md`.
2. Read `docs/PROJECT_CONTEXT.md`.
3. Read `docs/PROGRESS.md`.
4. Read relevant sections of `docs/PORTFOLIO_AUDIT.md` and `docs/CONTENT_INVENTORY.md`.
5. Consult `docs/DECISIONS.md` before proposing changes that could conflict with previous decisions.

If a documentation file does not exist yet, do not assume its contents. Create it when appropriate.

### Knowledge Preservation Rules

- Never repeat a full repository audit if a sufficiently detailed audit already exists.
- Do not discard or overwrite previously discovered information.
- Update documentation when new facts are discovered or existing facts change.
- Record relevant file paths, component names, dependencies, and implementation details.
- Clearly distinguish verified facts, assumptions, and items requiring confirmation.
- Do not turn assumptions into confirmed project facts.
- Keep documentation concise, structured, and current.
- Avoid duplicating the same information across multiple documents. Link to the relevant document instead.

### Task Completion and Handoff

After completing an approved task:

1. Update `docs/PROJECT_CONTEXT.md` if architecture or implementation details changed.
2. Update `docs/PORTFOLIO_AUDIT.md` when new audit findings or corrections are necessary.
3. Update `docs/CONTENT_INVENTORY.md` if portfolio content changed.
4. Update `docs/DECISIONS.md` when a significant decision is made.
5. Update `docs/PROGRESS.md` with completed work, outstanding issues, and the exact recommended next task.

Do not update documents unnecessarily if nothing relevant changed.

### Next AI Agent

The next agent must use the existing documentation as its starting context.

It should:
- Understand what previous agents have completed.
- Reuse verified discoveries.
- Inspect only relevant source files for its assigned task.
- Avoid repeating completed investigations.
- Verify documentation against code when there is a meaningful discrepancy.
- Update documentation after resolving discrepancies.

**The documentation is the persistent project memory. The repository code remains the source of truth for actual implementation.**