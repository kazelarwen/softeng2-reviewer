# Software Engineering Reviewer

A responsive finals reviewer for Chapters 4–6, built with Next.js, TypeScript, Tailwind CSS, and Lucide icons. The question bank is bundled with the site; learner progress stays in browser LocalStorage. No account, database, paid API, or external AI service is required.

## Run locally

    npm install
    npm run dev

Open http://localhost:3000. Validate with npm run validate:bank, npm run typecheck, npm run lint, and npm run build.

## Deploy to Vercel

Import this folder as a Next.js project in Vercel, keep the default build command (npm run build), and deploy. The question bank ships with the application.

## Question bank

The unified bank contains the 45 supplied TXT questions, identification variants, and 327 additional questions based on the three lecture PDFs (411 bank entries total). See QUESTION_COVERAGE.md for chapter/topic mapping and source-validation notes.
