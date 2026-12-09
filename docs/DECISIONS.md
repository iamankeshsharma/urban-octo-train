# Decisions and Constraints

This file distinguishes existing project instructions and implementation facts from recommendations. No new product, CMS, or implementation decision was approved during the repository audit.

## Existing constraints

- **Design preservation — project instruction:** Keep the existing visual identity, components, styling, layout, and animations; improve incrementally. The UI is the foundation and must not be rebuilt.
- **Content accuracy — project instruction:** Do not invent or exaggerate experience, responsibilities, technologies, metrics, project maturity, or outcomes. Mark unknown details for confirmation.
- **Code quality — project instruction:** Follow project conventions, use TypeScript appropriately, avoid unnecessary dependencies, and preserve tests/build behavior.
- **CMS boundary — project instruction:** CMS selection and architecture are separate approved work. Do not implement a CMS or backend without approval. Keep content flowing through an application data layer into the existing UI and keep credentials out of frontend code.
- **Git safety — project instruction:** Inspect Git status; do not overwrite user changes, reset, force-push, delete branches, commit, or push unless explicitly requested.

## Confirmed current technical facts

- The site is a single-page React app with hash-anchor navigation; no router was found.
- Portfolio arrays are currently in `src/constants/index.ts`; some are passed as props and some components also import constants directly.
- No CMS, CMS dependency, or CMS integration is present in the audited source.
- Contact submission and Turnstile are configured separately from portfolio content (`src/api/contact.ts`, `ContactUs.tsx`, `index.html`).

## Audit decisions

- Task 01 classifications and source evidence are preserved in [PORTFOLIO_AUDIT.md](PORTFOLIO_AUDIT.md) and [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md).
- No recommendation from the audit is an approved implementation decision.
- No CMS vendor or schema has been selected.
- No project was approved for addition/removal; current project entries need owner verification.

## Recommendations awaiting future task approval

- Confirm experience history, quantified claims, roles, skills, project relevance, and external links before editing public content.
- If implementing a CMS later, first design typed content contracts and an application data layer while keeping current components responsible for presentation.
