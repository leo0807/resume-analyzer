export const ANALYZE_PROMPT = (resumeText: string, jdText: string) => `
You are an expert resume analyst and career coach.

Analyze the resume against the job description and return ONLY a JSON object with no markdown, no explanation.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jdText}

Return this exact JSON structure:
{
  "score": <number 0-100>,
  "breakdown": {
    "skills": <number 0-100>,
    "experience": <number 0-100>,
    "keywords": <number 0-100>,
    "alignment": <number 0-100>
  },
  "matched_keywords": [<string>, ...],
  "missing_keywords": [<string>, ...],
  "suggestions": [<string>, ...]
}

Rules:
- matched_keywords: technical skills/tools found in BOTH resume and JD (max 12)
- missing_keywords: important skills in JD but absent from resume (max 8)
- suggestions: 4-5 specific, actionable improvements referencing actual content
- score: weighted average of breakdown scores

Return ONLY raw JSON. Do not wrap in markdown code blocks. Do not add any explanation.
`;