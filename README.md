# ResumeAI — Smart Match Analyzer

An AI-powered resume analyzer that matches your resume against job descriptions, identifies keyword gaps, and provides actionable improvement suggestions.

ResumeAI — AI-Powered Resume Analyzer                    2026
Next.js · TypeScript · Claude AI (via OpenRouter) · Vercel

Built a full-stack AI tool that matches resumes against job descriptions,
providing match scores, keyword gap analysis, and tailored improvement
suggestions. Supports PDF, DOCX, and TXT parsing with structured JSON
output from LLM. Deployed on Vercel with sub-3s analysis latency.

**Live Demo:** [your-app.vercel.app](https://resume-analyzer-ten-vert.vercel.app/)

![ResumeAI Screenshot](./public/image.png)

## Features

- **Match Score** — Overall compatibility score with breakdown across skills, experience, keywords, and role alignment
- **Keyword Analysis** — Identifies matched and missing keywords between your resume and the JD
- **Actionable Suggestions** — 4-5 specific improvements referencing actual content from your resume
- **Multi-format Support** — Accepts PDF, DOCX, TXT, and MD files for both resume and JD

## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **AI:** Claude Haiku via OpenRouter API
- **File Parsing:** unpdf (PDF), mammoth (DOCX)
- **Deployment:** Vercel

## Getting Started

### Prerequisites
- Node.js 18+
- OpenRouter API key → [openrouter.ai](https://openrouter.ai)

### Installation
```bash
git clone https://github.com/yourusername/resume-analyzer
cd resume-analyzer
npm install
```

Create `.env.local`:
```
OPENROUTER_API_KEY=your_key_here
```
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Architecture
```
app/
├── api/analyze/route.ts   # API endpoint — file parsing + AI analysis
├── page.tsx               # Main page, state management
└── globals.css            # Design tokens
components/
├── UploadSection.tsx      # File upload + JD input
└── ResultsPanel.tsx       # Score ring, keyword tags, suggestions
lib/
├── parseFile.ts           # Multi-format file parser
└── prompts.ts             # Claude prompt template
```

## How It Works

1. User uploads resume (PDF/DOCX/TXT) and provides a job description
2. Server extracts plain text from both files
3. Claude analyzes the content and returns structured JSON with score, keywords, and suggestions
4. Frontend renders animated results with score ring and keyword tags

## License

MIT