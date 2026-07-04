# tayyabsarwar.com — AI Tayyab

A clean Next.js portfolio website with an AI chatbot for recruiters.

## Setup
1. Install Node.js 18+
2. Run: `npm install`
3. Copy `.env.example` to `.env.local`
4. Add your OpenAI API key as `OPENAI_API_KEY`
5. Run: `npm run dev`
6. Open: http://localhost:3000

## Deploy on Vercel
1. Upload the extracted files to the root of your GitHub repo.
2. Import the repo in Vercel.
3. Add Environment Variable: `OPENAI_API_KEY`.
4. Deploy.

## Edit content
- `lib/profile.ts` controls CV, projects and chatbot knowledge.
- `app/page.tsx` controls homepage.
- `app/projects/page.tsx` controls project cards.
