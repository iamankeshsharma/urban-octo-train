# Content Inventory

This records the content present in source as audited. KEEP means useful and reasonably clear from repository context; UPDATE means present but needs editorial review; VERIFY means source alone cannot establish accuracy. No item is marked REMOVE because the audit did not establish that any item is irrelevant or false. These labels do not independently prove personal-history claims.

## Homepage and profile

| Classification | Current content | Source / note |
|---|---|---|
| KEEP | `ANKESH SHARMA` | Literal heading in `src/components/HeroSection/HeroSection.tsx`. |
| VERIFY | Profile photo, alt text “profile photo of ankesh” | `public/assets/user.jpeg`, referenced in HeroSection. Identity/current suitability not independently confirmed. |
| UPDATE | Rotating labels: “Software Engineer”; “Frontend Developer”; “UI Developer”; “React Developer”; “Angular Developer”; “JavaScript Developer”; “Python Developer”; “Java Developer”; “Aspiring Full Stack Developer”; “MVP Developer” | `tags` in `src/constants/index.ts`; mixed and overlapping positioning. Intended target positioning in project instructions is Frontend Developer | React.js | Next.js | TypeScript. |
| UPDATE | Hero technology icon row | `skills` in `src/constants/index.ts`: MongoDb, Bash, Linux, Bootstrap, TailwindCss, Git, Python, React, Java, Angular, JavaScript, Html, TypeScript, CSS. The React SVG currently has Python as its aria label. Confirm which skills should remain. |
| VERIFY | About / biography | No About section or biography exists in the inspected application. Requires owner-supplied content if desired. |

## Experience

Entries below preserve the source wording. Dates, roles, companies, and claims require owner confirmation. Source: `experiences` in `src/constants/index.ts`.

| Classification | Role, employer, dates | Current description bullets |
|---|---|---|
| VERIFY | Associate Software Engineer — Creowis Technologies Pvt. Ltd.; JUL 25–OCT 25 | “Developed and maintained scalable frontend components using React, Next.js and Tailwind CSS.” “Worked with design systems to ensure UI consistency across project.” “Followed Agile & Scrum practices, participating in sprint planning and reviews.” “Raised multiple production-ready PRs, successfully reviewed and merged.” “Used conventional commits and Git workflows for clean version control.” |
| VERIFY | Intern — Creowis Technologies Pvt. Ltd.; JUN 25–JUL 25 | “Contributed to real-world frontend features using React and Tailwind.” “Collaborated with senior developers through code reviews and PR workflows.” “Strengthend understanding of component-based architecture.” |
| VERIFY | UI Developer — Outhum Media Pvt. Ltd.; JAN 22–MAY 23 | “Build responsive Angular applications with improved UX and performance.” “Reduced page load time through UI optimization techniques.” “Delivered new UI features, increasing user engagement by 25% ̃” “Debugged and optimized frontend code, reducing UI bugs by 10%” |
| VERIFY | Intern — Outhum Media Pvt. Ltd.; SEP 21–DEC 21 | “Collaborated with team members during brainstorming sessions” |
| VERIFY | Python Trainee — Solitaire Infosys Inc.; JUN 20–JUL 20 | “Developed a billing software application using Python and Tkinter” “Earned certification for successful program completion” “Collaborated with cross - functional teams, improving delivery efficiency.” |

## Projects

Project entries are in `src/constants/index.ts`; displayed through `ProjectSection` / `ProjectCard`. Each has a repository link and no configured demo or project screenshot. Verify implementation state, links, technologies, and continued relevance before making claims.

| Classification | Name and current description | Current tags | Repository |
|---|---|---|---|
| VERIFY | **Weather App** — “Weather app is a simple weather app that uses OpenWeatherMap API to get the weather data of a city.” | `react`, `weather app`, `api integration` | https://github.com/iamankeshsharma/weather-app |
| VERIFY | **PresenterCanvasOverlay** — “Capture screen content or application windows, overlay live camera feed onto canvas, simulating a presenter delivering a presentation.” | `python`, `opencv`, `mediapipe` | https://github.com/iamankeshsharma/PresenterCanvasOverlay |
| VERIFY | **LittleBrother(GUI)** — “LittleBrother is an information collection tool (OSINT), It is basically a CLI based tool which aims to carry out research on a French, Swiss,Luxembourgish or Belgian person.It provides various modules that allow efficient searches. LittleBrother-GUI- is a extended version of that, It is a GUI based tool.We need some of your information to run this tool properly, We promise you not to leak your data and try to make it more secure.” | `osint`, `information gathering tool`, `cli tool`, `gui tool` | https://github.com/iamankeshsharma/LittleBrother-GUI- |

Project-specific screenshots are not configured. The shared profile image is `public/assets/user.jpeg`. The project card clips description text, so full descriptions may not appear.

The project instructions also identify QuoteMatey, VCAS, Kawasaki India E-Shop, and Mundo Tibet as candidates for portfolio presentation. They are not entries in the audited portfolio content array. Their implementation or contribution details must be verified before adding them; refer to `AGENTS.md` for the supplied constraints and factual notes.

## Education

| Classification | Current content |
|---|---|
| VERIFY | No education section or education details found in the inspected application. Requires owner confirmation if it should be included. |

## Contact, calls to action, and social links

| Classification | Current content | Source / note |
|---|---|---|
| KEEP | Contact heading `&lt;ContactUs /&gt;`; fields `Email`, `Message Here`; placeholders `username@gmail.com`, `Your message here...`; submit button `Submit`; status/error messages in code | `src/components/ContactUs/ContactUs.tsx`. Form submits email/message with Turnstile token. |
| VERIFY | Contact API endpoint `${import.meta.env.VITE_BASE_URL}/api/contact` and Turnstile site key `VITE_TURNSTILE_SITE_KEY` | `src/api/contact.ts`, `ContactUs.tsx`; actual configured values and deployment are unknown. `.env` was not inspected. |
| VERIFY | BlueSky — https://bsky.app/profile/iamankeshsharma.bsky.social | `socialLinks` in `src/constants/index.ts`; availability/ownership unverified. |
| VERIFY | Discord — https://discord.com/users/codewithchai | `socialLinks`; availability/ownership unverified. |
| VERIFY | LinkedIn — https://www.linkedin.com/in/ankesh054/ | `socialLinks`; availability/ownership unverified. |
| VERIFY | Twitter/X — https://x.com/imankeshsharma | `socialLinks`; availability/ownership unverified. |
| VERIFY | GitHub — https://github.com/iamankeshsharma | `socialLinks` and footer attribution; link not opened during audit. |
| UPDATE | Footer attribution: “Designed and Developed by iamankeshsharma” | `src/components/FooterNote/FooterNote.tsx`; wording is hardcoded. |
| VERIFY | README live demo: https://urban-octo-train-549547826722.us-central1.run.app | `README.md`; deployment availability and correspondence to current source were not checked. |

## Other headings and document metadata

Section headings rendered in source are `<Experience />` and `<Projects />`; contact heading is noted above. `index.html` title is “Portfolio Website” (UPDATE: generic title). There is no About, Education, or separate skills section heading.
